import { neon } from "@neondatabase/serverless";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { S3Client, PutObjectCommand, DeleteObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const jwks = process.env.NEON_AUTH_JWKS_URL ? createRemoteJWKSet(new URL(process.env.NEON_AUTH_JWKS_URL)) : null;
const issuer = process.env.NEON_AUTH_BASE_URL ? new URL(process.env.NEON_AUTH_BASE_URL).origin : null;
const bucket = process.env.PROPERTY_MEDIA_BUCKET || "property-media";
const s3 = new S3Client({ region: process.env.AWS_REGION || "eu-central-1", endpoint: process.env.AWS_ENDPOINT_URL_S3, forcePathStyle: true });
async function userId(req) {
  const h=req.headers.authorization||"";
  if(!h.toLowerCase().startsWith("bearer ")||!jwks||!issuer)return null;
  try { const {payload}=await jwtVerify(h.slice(7),jwks,{issuer}); return typeof payload.sub==="string"?payload.sub:null; } catch { return null; }
}
const types={
 "image/jpeg":{ext:"jpg",kind:"photo",max:15*1024*1024},
 "image/png":{ext:"png",kind:"photo",max:15*1024*1024},
 "image/webp":{ext:"webp",kind:"photo",max:15*1024*1024},
 "video/mp4":{ext:"mp4",kind:"video",max:100*1024*1024},
 "video/webm":{ext:"webm",kind:"video",max:100*1024*1024},
 "video/quicktime":{ext:"mov",kind:"video",max:100*1024*1024}
};
export default async function handler(req,res){
 res.setHeader("Cache-Control","no-store");
 if(!["GET","POST","DELETE"].includes(req.method)){res.setHeader("Allow","GET, POST, DELETE");return res.status(405).json({error:"Method not allowed"});}
 const owner=await userId(req); if(!owner)return res.status(401).json({error:"Sign in to manage listing media."});
 if(!process.env.DATABASE_URL||!process.env.AWS_ACCESS_KEY_ID||!process.env.AWS_SECRET_ACCESS_KEY||!process.env.AWS_ENDPOINT_URL_S3)return res.status(503).json({error:"Media storage is not configured for this preview."});
 const sql=neon(process.env.DATABASE_URL);
 try {
  if(req.method==="GET"){
   const id=Number(req.query.property_id); if(!Number.isSafeInteger(id)||id<=0)return res.status(400).json({error:"Valid property ID required."});
   const rows=await sql`SELECT id,media_type,object_key,content_type,size_bytes,created_at FROM public.mp_property_media WHERE property_id=${id} AND owner_id=${owner} ORDER BY created_at`;
   const base=process.env.AWS_ENDPOINT_URL_S3.replace(/\/$/,"")+"/"+bucket+"/";
   return res.status(200).json({media:rows.map(x=>({...x,url:base+x.object_key}))});
  }
  if(req.method==="POST"){
   const {action,property_id,content_type,size_bytes,object_key}=req.body||{};
   const id=Number(property_id); if(!Number.isSafeInteger(id)||id<=0)return res.status(400).json({error:"Valid property ID required."});
   const own=await sql`SELECT id FROM public.mp_properties WHERE id=${id} AND owner_id=${owner} AND status <> 'archived' LIMIT 1`;
   if(!own.length)return res.status(404).json({error:"This listing was not found in your account."});
   if(action==="presign"){
    const spec=types[String(content_type||"").toLowerCase()];
    const size=Number(size_bytes);
    if(!spec||!Number.isSafeInteger(size)||size<=0||size>spec.max)return res.status(400).json({error:"Unsupported file type or file is too large. Photos: JPG, PNG or WEBP up to 15 MB. Videos: MP4, WEBM or MOV up to 100 MB."});
    const key=owner+"/"+id+"/"+crypto.randomUUID()+"."+spec.ext;
    const command=new PutObjectCommand({Bucket:bucket,Key:key,ContentType:content_type,CacheControl:"public, max-age=31536000, immutable"});
    const upload_url=await getSignedUrl(s3,command,{expiresIn:600});
    const public_url=process.env.AWS_ENDPOINT_URL_S3.replace(/\/$/,"")+"/"+bucket+"/"+key;
    return res.status(200).json({upload_url,public_url,object_key:key,media_type:spec.kind,content_type,size_bytes:size});
   }
   if(action==="register"){
    const key=String(object_key||""); const spec=types[String(content_type||"").toLowerCase()]; const size=Number(size_bytes);
    if(!spec||!key.startsWith(owner+"/"+id+"/")||!Number.isSafeInteger(size)||size<=0||size>spec.max)return res.status(400).json({error:"Invalid media upload details."});
    const head=await s3.send(new HeadObjectCommand({Bucket:bucket,Key:key}));
    if(Number(head.ContentLength)!==size||head.ContentType!==content_type)return res.status(400).json({error:"Uploaded file verification failed. Please upload again."});
    const rows=await sql`INSERT INTO public.mp_property_media(property_id,owner_id,media_type,object_key,content_type,size_bytes) VALUES(${id},${owner},${spec.kind},${key},${content_type},${size}) RETURNING id,media_type,object_key,content_type,size_bytes,created_at`;
    const url=process.env.AWS_ENDPOINT_URL_S3.replace(/\/$/,"")+"/"+bucket+"/"+key;
    return res.status(201).json({media:{...rows[0],url}});
   }
   return res.status(400).json({error:"Unknown media action."});
  }
  const mediaId=Number(req.query.id); if(!Number.isSafeInteger(mediaId)||mediaId<=0)return res.status(400).json({error:"Valid media ID required."});
  // Delete the object first so a storage failure never removes the database
  // reference. If the database delete fails afterward, retrying is safe because
  // S3-compatible DeleteObject is idempotent for an already-missing object.
  const rows=await sql`SELECT object_key FROM public.mp_property_media WHERE id=${mediaId} AND owner_id=${owner} LIMIT 1`;
  if(!rows.length)return res.status(404).json({error:"Media not found."});
  await s3.send(new DeleteObjectCommand({Bucket:bucket,Key:rows[0].object_key}));
  const deleted=await sql`DELETE FROM public.mp_property_media WHERE id=${mediaId} AND owner_id=${owner} RETURNING id`;
  if(!deleted.length)return res.status(404).json({error:"Media not found."});
  return res.status(200).json({message:"Media deleted."});
 }catch(e){console.error("Property media API:",e?.message||"unknown");return res.status(503).json({error:"Could not process media. Check storage setup and try again."});}
}
