(() => {
  const select = document.querySelector(".lang");
  if (!select) return;
  const dict = {
    OR: {
      "Property opportunities across Ethiopia":"Carraa qabeenyaa Itoophiyaa guutuu keessatti",
      "Simple · Direct · Trusted":"Salphaa · Kallattii · Amanamaa",
      "Vehicles":"Konkolaattota","Explore properties":"Manneen qabeenyaa ilaali","How it works":"Akkaataa itti hojjetu","About":"Waa'ee keenya",
      "Sign in / Create account":"Seeni / Herrega bani","Admin Dashboard":"Daashboordii Bulchiinsaa","List a property ↗":"Qabeenya galmeessi ↗",
      "A better way to find your place":"Bakka kee argachuuf karaa salphaa","Find a place":"Bakka kee","belong.":"argadhu.",
      "Discover homes, land and commercial spaces for sale or rent. Connect with property owners and take your next step with confidence.":"Manneen, lafaafi iddoowwan daldalaa gurgurtaa ykn kiraa irratti jiran barbaadi. Abbootii qabeenyaa waliin kallattiin wal qunnami.",
      "Explore properties ↗":"Qabeenya ilaali ↗","Advertise your property":"Qabeenya kee beeksisi","Your next chapter starts here.":"Jireenyi kee haaraan as irraa jalqaba.","Homes · Land · Commercial":"Mana · Lafa · Daldala",
      "What are you looking for?":"Maal barbaaddaa?","City, area or property name":"Magaalaa, naannoo ykn maqaa qabeenyaa","Property type":"Gosa qabeenyaa","All property types":"Gosa qabeenyaa hunda",
      "Listing purpose":"Kaayyoo beeksisaa","Buy or rent":"Bituu ykn kireeffachuu","For sale":"Gurgurtaaf","For rent":"Kiraaf","Search properties →":"Qabeenya barbaadi →",
      "Explore opportunities":"Carraawwan ilaali","Find the right property":"Qabeenya sirrii argadhu","Browse by purpose and discover what suits your plans.":"Kaayyoo keetiin barbaadi; kan siif malu argadhu.",
      "Have a property? List it →":"Qabeenya qabdaa? Galmeessi →","All listings":"Beeksisa hunda","Land":"Lafa","Houses":"Manneen","House":"Mana","Apartments":"Apartimentii",
      "Property listings are coming soon.":"Beeksisni qabeenyaa dhiheenya ni jiraata.","New listings will appear here once owners start publishing on MILKI PROPERTY.":"Abbootiin qabeenyaa yeroo beeksisa maxxansan asitti ni mul'ata.",
      "Listings displayed here will be submitted by property owners and reviewed before publication.":"Beeksisni asitti mul'atu abbootii qabeenyaatiin dhiyaatee maxxanfamuu dura ni sakatta'ama.",
      "Vehicles for sale & rent":"Konkolaattota gurgurtaa fi kiraa","Cars and other vehicles, all in one MILKI PROPERTY marketplace.":"Konkolaattotaa fi geejjiboota biroo gabaa MILKI PROPERTY tokko keessatti.",
      "List your vehicle ↗":"Konkolaataa kee galmeessi ↗","All vehicles":"Konkolaattota hunda","Loading vehicles…":"Konkolaattota fe'aa jira…",
      "Your property journey, in one simple dashboard.":"Adeemsa qabeenyaa kee daashboordii salphaa tokko keessatti.","Sign in securely to submit a property, update its details and follow the review status. Every new listing and edit is checked before publication.":"Qabeenya galmeessuuf, odeeffannoo isaa haaromsuuf, haala sakatta'iinsaa hordofuuf nageenyaan seeni. Beeksisni haaraan hundi maxxanfamuu dura ni sakatta'ama.",
      "Open owner dashboard ↓":"Daashboordii abbaa qabeenyaa bani ↓","Your listings are private to your account. Only approved properties appear publicly.":"Beeksisni kee herrega kee qofaaf mul'ata. Qabeenyi ragga'e qofa uummataaf mul'ata.",
      "Account":"Herrega","Secure sign-in":"Seensa nageenya qabu","Email and password":"Imeelii fi jecha icciitii","My properties":"Qabeenya koo","Add & edit":"Dabali fi gulaali","Manage your listings":"Beeksisa kee bulchi","Review status":"Haala sakatta'iinsaa","Track progress":"Adeemsa hordofi","Pending · Published":"Eegaa jira · Maxxanfame","Owner tools":"Meeshaalee abbaa qabeenyaa","Archive":"Kuusi","Manage active listings":"Beeksisa hojii irra jiru bulchi",
      "Clear from start to finish":"Jalqabaa hanga dhumaatti ifa","Property search, made simpler.":"Barbaacha qabeenyaa salphifne.","A straightforward process for people looking and people listing.":"Namoota barbaadaniifi beeksisa galmeessaniif adeemsa salphaa.",
      "Search with clarity":"Ifatti barbaadi","Explore property types and compare locations, prices, photos and details.":"Gosa qabeenyaa ilaali; bakka, gatii, suuraafi odeeffannoo wal bira qabi.",
      "Reach the owner":"Abbaa qabeenyaa qunnami","Review listing information and contact details shared through the platform.":"Odeeffannoo beeksisaafi quunnamtii karaa marsariitichaa kenname ilaali.",
      "Arrange a viewing":"Daawwannaa qopheessi","Speak directly, ask questions and arrange a visit before making a decision.":"Kallattiin dubbadhu, gaaffii gaafadhu; murteessuu dura daawwannaa qopheessi.",
      "Have a property to sell or rent?":"Qabeenya gurguruu ykn kireessuu qabdaa?","Reach people searching for their next home, land or business space.":"Namoota mana, lafaa ykn iddoo daldalaa barbaadan bira ga'i.",
      "Open owner dashboard ↗":"Daashboordii abbaa qabeenyaa bani ↗","About MILKI PROPERTY":"Waa'ee MILKI PROPERTY",
      "A clearer connection between property and people.":"Walitti dhufeenya ifa ta'e qabeenyaafi namoota gidduu.","MILKI PROPERTY is being built to make it easier to discover and advertise real estate opportunities in Ethiopia. Our goal is to make property information easier to find and owner connections more straightforward.":"MILKI PROPERTY carraawwan qabeenyaa Itoophiyaa keessatti argachuufi beeksisuun akka salphatuuf ijaaramaa jira. Kaayyoon keenya odeeffannoo qabeenyaa salphatti akka argamuufi abbootiin qabeenyaa salphatti akka wal qunnaman gochuudha.",
      "Properties":"Qabeenya","List a property":"Qabeenya galmeessi","Get in touch":"Nu qunnamaa","Email us":"Imeelii nuuf ergaa","All property types":"Gosa qabeenyaa hunda"
    },
    AM: {
      "Property opportunities across Ethiopia":"በመላው ኢትዮጵያ ያሉ የንብረት እድሎች",
      "Simple · Direct · Trusted":"ቀላል · ቀጥተኛ · አስተማማኝ",
      "Vehicles":"ተሽከርካሪዎች","Explore properties":"ንብረቶችን ይመልከቱ","How it works":"እንዴት እንደሚሰራ","About":"ስለ እኛ",
      "Sign in / Create account":"ይግቡ / መለያ ይፍጠሩ","Admin Dashboard":"የአስተዳዳሪ ዳሽቦርድ","List a property ↗":"ንብረት ያስመዝግቡ ↗",
      "A better way to find your place":"ቤትዎን ለማግኘት ቀላል መንገድ","Find a place":"የሚመጥን ቦታ","belong.":"ያግኙ።",
      "Discover homes, land and commercial spaces for sale or rent. Connect with property owners and take your next step with confidence.":"ለሽያጭ ወይም ለኪራይ የሚቀርቡ ቤቶችን፣ መሬቶችንና የንግድ ቦታዎችን ያግኙ። ከባለንብረቶች ጋር በቀጥታ ይገናኙ።",
      "Explore properties ↗":"ንብረቶችን ይመልከቱ ↗","Advertise your property":"ንብረትዎን ያስተዋውቁ","Your next chapter starts here.":"አዲሱ ምዕራፍዎ እዚህ ይጀምራል።","Homes · Land · Commercial":"ቤቶች · መሬት · ንግድ",
      "What are you looking for?":"ምን ይፈልጋሉ?","City, area or property name":"ከተማ፣ አካባቢ ወይም የንብረት ስም","Property type":"የንብረት አይነት","All property types":"ሁሉም የንብረት አይነቶች",
      "Listing purpose":"የማስታወቂያ ዓላማ","Buy or rent":"መግዛት ወይም መከራየት","For sale":"ለሽያጭ","For rent":"ለኪራይ","Search properties →":"ንብረቶችን ፈልግ →",
      "Explore opportunities":"እድሎችን ይመልከቱ","Find the right property":"ተስማሚ ንብረት ያግኙ","Browse by purpose and discover what suits your plans.":"በዓላማ ይፈልጉና ከእቅድዎ ጋር የሚስማማውን ያግኙ።",
      "Have a property? List it →":"ንብረት አለዎት? ያስመዝግቡ →","All listings":"ሁሉም ማስታወቂያዎች","Land":"መሬት","Houses":"ቤቶች","House":"ቤት","Apartments":"አፓርታማዎች",
      "Property listings are coming soon.":"የንብረት ማስታወቂያዎች በቅርቡ ይታያሉ።","New listings will appear here once owners start publishing on MILKI PROPERTY.":"ባለንብረቶች ማስታወቂያ ሲያቀርቡ እዚህ ይታያሉ።",
      "Listings displayed here will be submitted by property owners and reviewed before publication.":"እዚህ የሚታዩ ማስታወቂያዎች ከመታተማቸው በፊት ይገመገማሉ።",
      "Vehicles for sale & rent":"ለሽያጭና ለኪራይ የሚቀርቡ ተሽከርካሪዎች","Cars and other vehicles, all in one MILKI PROPERTY marketplace.":"መኪናዎችና ሌሎች ተሽከርካሪዎች በአንድ MILKI PROPERTY ገበያ።",
      "List your vehicle ↗":"ተሽከርካሪዎን ያስመዝግቡ ↗","All vehicles":"ሁሉም ተሽከርካሪዎች","Loading vehicles…":"ተሽከርካሪዎች በመጫን ላይ…",
      "Your property journey, in one simple dashboard.":"የንብረት ሂደትዎን በአንድ ቀላል ዳሽቦርድ።","Sign in securely to submit a property, update its details and follow the review status. Every new listing and edit is checked before publication.":"ንብረት ለማስገባት፣ ዝርዝሩን ለማዘመንና የግምገማ ሁኔታውን ለመከታተል በደህና ይግቡ።",
      "Open owner dashboard ↓":"የባለንብረት ዳሽቦርድ ይክፈቱ ↓","Your listings are private to your account. Only approved properties appear publicly.":"ማስታወቂያዎችዎ በመለያዎ ውስጥ ብቻ ናቸው። የተፈቀዱ ንብረቶች ብቻ ለህዝብ ይታያሉ።",
      "Account":"መለያ","Secure sign-in":"ደህንነቱ የተጠበቀ መግቢያ","Email and password":"ኢሜይልና የይለፍ ቃል","My properties":"የእኔ ንብረቶች","Add & edit":"ጨምርና አርትዕ","Manage your listings":"ማስታወቂያዎችዎን ያስተዳድሩ","Review status":"የግምገማ ሁኔታ","Track progress":"ሂደቱን ይከታተሉ","Pending · Published":"በመጠባበቅ ላይ · ታትሟል","Owner tools":"የባለንብረት መሳሪያዎች","Archive":"ወደ ማህደር","Manage active listings":"ንቁ ማስታወቂያዎችን ያስተዳድሩ",
      "Clear from start to finish":"ከመጀመሪያ እስከ መጨረሻ ግልጽ","Property search, made simpler.":"የንብረት ፍለጋ ቀላል ሆኗል።","A straightforward process for people looking and people listing.":"ለሚፈልጉና ለሚያስመዘግቡ ቀላል ሂደት።",
      "Search with clarity":"በግልጽ ይፈልጉ","Explore property types and compare locations, prices, photos and details.":"የንብረት አይነቶችን ይመልከቱ፤ ቦታ፣ ዋጋ፣ ፎቶና ዝርዝሮችን ያነጻጽሩ።",
      "Reach the owner":"ባለንብረቱን ያግኙ","Review listing information and contact details shared through the platform.":"የንብረቱን መረጃና የመገናኛ ዝርዝሮችን ይመልከቱ።",
      "Arrange a viewing":"ጉብኝት ያዘጋጁ","Speak directly, ask questions and arrange a visit before making a decision.":"በቀጥታ ይነጋገሩ፣ ጥያቄ ይጠይቁና ከመወሰንዎ በፊት ጉብኝት ያዘጋጁ።",
      "Have a property to sell or rent?":"ለመሸጥ ወይም ለማከራየት ንብረት አለዎት?","Reach people searching for their next home, land or business space.":"ቤት፣ መሬት ወይም የንግድ ቦታ የሚፈልጉ ሰዎችን ያግኙ።",
      "Open owner dashboard ↗":"የባለንብረት ዳሽቦርድ ይክፈቱ ↗","About MILKI PROPERTY":"ስለ MILKI PROPERTY",
      "A clearer connection between property and people.":"በንብረትና በሰዎች መካከል ግልጽ ግንኙነት።","Properties":"ንብረቶች","List a property":"ንብረት ያስመዝግቡ","Get in touch":"ያግኙን","Email us":"ኢሜይል ይላኩ"
    }
  };
  const originals = new WeakMap();
  function translate(root=document.body) {
    const lang=select.value;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let n;
    while((n=walker.nextNode())) {
      if(!originals.has(n)) originals.set(n,n.nodeValue);
      const original=originals.get(n);
      const key=original.trim();
      const translated=dict[lang]?.[key];
      if(translated) n.nodeValue=original.replace(key,translated);
      else if(lang==="EN") n.nodeValue=original;
    }
    document.documentElement.lang=lang==="OR"?"om":lang==="AM"?"am":"en";
    document.querySelectorAll("input[placeholder]").forEach(el=>{
      if(!el.dataset.originalPlaceholder) el.dataset.originalPlaceholder=el.placeholder;
      const key=el.dataset.originalPlaceholder;
      const val=dict[lang]?.[key];
      if(val)el.placeholder=val;else if(lang==="EN")el.placeholder=key;
    });
  }
  const saved=localStorage.getItem("milki-property-language");
  if(["EN","OR","AM"].includes(saved))select.value=saved;
  select.addEventListener("change",()=>{localStorage.setItem("milki-property-language",select.value);translate();});
  translate();
  new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===Node.ELEMENT_NODE)translate(n);else if(n.nodeType===Node.TEXT_NODE){const key=n.nodeValue.trim();const val=dict[select.value]?.[key];if(val)n.nodeValue=n.nodeValue.replace(key,val);}}))).observe(document.body,{childList:true,subtree:true});
})();