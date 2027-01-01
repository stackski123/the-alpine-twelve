/* ==========================================================================
   THE ALPINE TWELVE — Structured Trip Data (Alpe d'Huez · 16–23 Jan 2027)
   ========================================================================== */

window.ALPINE_DATA = {
  chaletPhotos: [
    {
      url: "assets/chalet_2.jpg",
      icon: "🏡",
      short: "Exterior",
      title: "Les Chalets de l'Altiport — Savoyarde Timber Facade & Private Balcony",
      caption: "Proper timber chalet architecture with panoramic mountain balconies. Ideal for sipping a morning brew while silently judging French skiers."
    },
    {
      url: "assets/chalet_3.jpg",
      icon: "🏔️",
      short: "Panorama",
      title: "High-Mountain Altiport Setting & Panoramic Peaks",
      caption: "Tucked quietly higher up the mountain with uninterrupted views across the Oisans massif — and 300 days of sunshine a year."
    },
    {
      url: "assets/chalet_5.jpg",
      icon: "⛷️",
      short: "Ski-In/Out",
      title: "1m to the Slopes — Genuine Ski-In, Ski-Out",
      caption: "Distance to slopes: 1 metre. Click in outside the front door and glide straight down toward Les Bergers lifts."
    },
    {
      url: "assets/chalet_11.jpg",
      icon: "🔥",
      short: "Fireplace",
      title: "Open-Plan Living Room & Stone Fireplace",
      caption: "Traditional wood-and-stone lounge with crackling fireplace and satellite TV — HQ for evening Top Trumps and post-sauna recovery."
    },
    {
      url: "assets/chalet_7.jpg",
      icon: "🍽️",
      short: "Dining",
      title: "Group Dining Table & Living Area for Twelve",
      caption: "Built for 12 hungry Brits, Mountain Fresh deliveries, and at least one heated debate about who ordered the wrong raclette cheese."
    },
    {
      url: "assets/chalet_9.jpg",
      icon: "🛏️",
      short: "Double",
      title: "Double Bedroom with Snowy Balcony Access",
      caption: "The coveted double bedroom — expect fierce diplomatic negotiations (or a game of rock-paper-scissors at The Red Lion) to claim it."
    },
    {
      url: "assets/chalet_10.jpg",
      icon: "🛌",
      short: "Twin Room",
      title: "Savoyarde Twin Bedroom",
      caption: "Cosy pine-panelled twin rooms with crisp linen included — because nobody wants to argue over duvets at 2am."
    },
    {
      url: "assets/chalet_13.jpg",
      icon: "🧖",
      short: "5 Baths",
      title: "One of 5 Bathrooms & 5 WCs (Plus Private Sauna)",
      caption: "Five bathrooms and five loos for twelve people: a mathematical triumph — and the tactical battlefield for Battleshits."
    }
  ],

  foodStores: [
    {
      id: "intermarche",
      name: "Intermarché Express — Les Bergers",
      badge: "Closest to Chalet",
      featured: true,
      distance: "~450m · 5 min walk",
      address: "179 Avenue des Marmottes, Centre Commercial Les Bergers",
      hours: "Daily 07:00 – 21:00 (Winter Season)",
      desc: "Your absolute lifeline. Compact, well-stocked mountain supermarket sitting right in the Les Bergers shopping gallery beside the ski hire and Marmottes 1 lift. Fresh in-store bakery & pastries, produce, cheeses, charcuterie, beers, wine, plus online ordering with chalet delivery.",
      banter: "Drop in on Saturday afternoon straight after grabbing skis. Grab baguettes, butter, and enough Kronenbourg to survive Day 1.",
      mapId: "store-intermarche"
    },
    {
      id: "carrefour",
      name: "Carrefour Montagne",
      badge: "Best Big Shop",
      featured: false,
      distance: "~1.1 km · 5 min free shuttle",
      address: "15 Avenue de l'Étendard, Resort Centre",
      hours: "Daily 07:00 – 22:00",
      desc: "The largest, brightest supermarket in central Alpe d'Huez with the longest opening hours (open till 10pm!). Widest aisles and best choice for a massive 12-person haul of breakfast gear, pasta nights, snacks, and decent supermarket wine deals.",
      banter: "Open until 22:00 — an astonishing display of French commercial stamina. Send a 3-man expedition on the free shuttle.",
      mapId: "store-carrefour"
    },
    {
      id: "sherpa",
      name: "Sherpa Supermarché",
      badge: "Raclette & Fondue Loans",
      featured: false,
      distance: "~1.2 km · Free shuttle",
      address: "La Galerie des Lacs, 96 Route de la Poste",
      hours: "Daily 08:00 – 21:00",
      desc: "Traditional Alpine specialist grocer famous for its 'Terre de l'Alpe' local Savoyarde counter, proper butcher & mountain cheeses, wine cellar — and best of all, they lend out raclette, fondue, and pierrade machines when you buy your cheese & meats there.",
      banter: "Mandatory stop for Chalet Cheese Night. Nothing heals a sore knee like half a kilo of melted Reblochon.",
      mapId: "store-sherpa"
    },
    {
      id: "spar",
      name: "Spar Supermarché",
      badge: "Main Strip Convenience",
      featured: false,
      distance: "~1.2 km · Avenue des Jeux",
      address: "205 Avenue des Jeux, Alpe d'Huez",
      hours: "Daily (Winter hours, click & collect available)",
      desc: "Classic convenience-style mini-supermarket right on the main Avenue des Jeux promenade near the bars and leisure centre. Slightly pricier than Carrefour, but unbeatable for quick top-ups and mixers on the way back to the shuttle.",
      banter: "Handy pit-stop when walking past Sphere Bar and suddenly remembering nobody bought milk.",
      mapId: "store-spar"
    },
    {
      id: "artisan",
      name: "La Cave des Alpes & Le Comptoir de l'Alpe",
      badge: "Artisan Cheese & Wine",
      featured: false,
      distance: "~1.1 km · Resort Centre",
      address: "154 Avenue des Jeux / 111 Place Joseph Paganon",
      hours: "09:30 – 12:30 & 16:00 – 20:00 (classic French lunch shut)",
      desc: "Proper rustic alpine fromageries and wine cellars packed floor-to-ceiling with aged Beaufort, Reblochon, cured mountain saucisson, génépi bottles, and Rhône/Savoie reds. Great for an elevated chalet apéro board.",
      banter: "Notice the mandatory 3.5-hour afternoon closure. Respect the Gallic siesta; arrive before 12:30 or after 16:00.",
      mapId: "store-artisan"
    },
    {
      id: "utile",
      name: "Supermarché UTILE — Éclose",
      badge: "Backup Option",
      featured: false,
      distance: "~1.3 km · Quartier de l'Éclose",
      address: "Quartier de l'Éclose, Alpe d'Huez",
      hours: "Daily (Winter Season)",
      desc: "No-frills neighbourhood mini-market in the quieter Éclose quarter — much less hectic on Saturday changeover afternoon when half of Britain descends on Les Bergers at once.",
      banter: "Secret reserve if Intermarché has been stripped bare of crisps and ham by incoming coaches.",
      mapId: "resort-centre"
    }
  ],

  shoppingChecklist: [
    { id: "kronenbourg", text: "288 Kronenbourg beers (12 crates of 24)", sub: "24 cold ones each for the week. Essential alpine hydration — Intermarché Express or Carrefour Montagne." },
    { id: "tea", text: "Yorkshire Tea bags (bring from the UK!)", sub: "Crucial diplomatic warning: French supermarket tea is legally classified as warm brown water." },
    { id: "brekkie", text: "Morning croissants, baguettes, eggs & bacon", sub: "Intermarché Express in Les Bergers opens at 07:00 sharp." },
    { id: "mf", text: "Pre-book Mountain Fresh chalet delivery", sub: "Use the Erna Low link for the free bottle of Côtes du Rhône on order #1." },
    { id: "coffee", text: "Ground coffee for the chalet cafetière", sub: "Chalet kitchen has kettle, cafetière & toaster ready to roll." },
    { id: "raclette", text: "Raclette / Fondue feast night kit", sub: "Borrow a raclette machine from Sherpa Supermarché (96 Route de la Poste)." },
    { id: "apero", text: "Chalet apéro snacks (vin chaud, saucisson & crisps)", sub: "Essential for the 16:30–19:00 sauna-to-pub transition window." },
    { id: "basics", text: "Olive oil, salt/pepper, dishwasher tabs & bin bags", sub: "Self-catered chalets never include spices; grab a starter pack on Day 1." },
    { id: "genepi", text: "One bottle of suspiciously herbal Génépi", sub: "Tastes like alpine pine needles and poor decisions. Tradition demands it." }
  ],

  crawlPlans: {
    carnage: {
      id: "carnage",
      name: "Plan A: The Full-Send Carnage",
      tag: "Outdoor Après → Live Music → 5am Club",
      budget: "€75 – €130+ pp",
      summary: "The definitive Alpe d'Huez rite of passage. Start dancing in ski boots at 2,300m at 2pm, ski down gracefully (in theory), line the stomach with Tex-Mex, and finish somewhere beneath Vieil Alpe.",
      stops: [
        {
          time: "14:00",
          venue: "La Folie Douce (Top of Marmottes 1)",
          detail: "Arrive at 14:00 sharp before the 15:00 bar crush. Open-air DJs, saxophonists, dancers on tables, and panoramic views. Ski down Bergers blue at 16:00 — straight back to our chalet!",
          mapId: "bar-folie"
        },
        {
          time: "16:45",
          venue: "New Sphere Bar",
          detail: "Quick freshen-up / shuttle to town for sunny terrace recovery pints, happy hour deals, sports screens, and Thursday night karaoke chaos.",
          mapId: "bar-sphere"
        },
        {
          time: "19:00",
          venue: "Smithy's Tavern (Vieil Alpe)",
          detail: "Book a 12-person dinner table for 19:00. Solid Tex-Mex & burgers to soak up altitude pints, then NEVER give up your table — live covers band cranks up and tables become dancefloors by 22:00.",
          mapId: "bar-smithys"
        },
        {
          time: "23:30",
          venue: "Zoo Bar",
          detail: "Literally connected to Smithy's. Tiny, loud, sweaty seasonaire favourite with strong pours, shooters, and DJ sets.",
          mapId: "bar-smithys"
        },
        {
          time: "01:30+",
          venue: "L'Igloo Club or Les Caves de l'Alpe",
          detail: "L'Igloo sits right downstairs from Smithy's (proper club & foam nights till 5am), or hit Les Caves de l'Alpe for FREE entry and electronic sets. Split a taxi back up to Altiport!",
          mapId: "bar-smithys"
        }
      ]
    },
    pub: {
      id: "pub",
      name: "Plan B: Proper Pints & Pub Crawl",
      tag: "Sunny Terrace → Irish Pub → Stock-Market Bar",
      budget: "€45 – €75 pp",
      summary: "Zero €400 champagne spraying, maximum pints, live bands, pool tables, and classic British-in-France pub atmosphere starting at 2pm.",
      stops: [
        {
          time: "14:00",
          venue: "Underground Bar (Sunny Terrace)",
          detail: "Full London Underground decor (Mind the Gap signs in the French Alps — iconic). Catch the afternoon sun on their terrace with the best-value pints in town and live reggae/rock bands.",
          mapId: "bar-underground"
        },
        {
          time: "17:00",
          venue: "O'Sharkey's Irish Bar",
          detail: "Top-tier Guinness, live Premier League & rugby on big screens, pool & foosball, friendly staff, and you can even bring pizza in from next door.",
          mapId: "bar-osharkeys"
        },
        {
          time: "20:00",
          venue: "FreeRide Bar (Stock-Market Drinks)",
          detail: "Live screens fluctuate beer and cocktail prices like Wall Street based on demand. Wait for the market crash (€2 Kronenbourg!), play pool, and witness brave souls attempting the toilet slide.",
          mapId: "bar-freeride"
        },
        {
          time: "22:30",
          venue: "Smithy's Tavern",
          detail: "End the pub crawl singing Oasis and Mr. Brightside with 200 fellow Brits while the French bartenders shrug admiringly.",
          mapId: "bar-smithys"
        }
      ]
    },
    classy: {
      id: "classy",
      name: "Plan C: Sun Terrace & Alpine Chic",
      tag: "Mountain Views → Cocktails → Wine & Tapas",
      budget: "€65 – €110 pp",
      summary: "For the mid-week recovery day (perhaps straight after a Spa afternoon) when your knees politely request cocktails and fondue over a 4am kebab.",
      stops: [
        {
          time: "14:00",
          venue: "La Folie Douce — La Fruitière Terrace",
          detail: "Take the sunny deckchairs early for a proper Savoyarde lunch and cold crisp rosé overlooking the peaks before the table-dancing hits full volume.",
          mapId: "bar-folie"
        },
        {
          time: "16:30",
          venue: "Le Sporting Bar (by the Ice Rink)",
          detail: "Ski-adjacent retro 70s leather-armchair lounge and historic hangout of the French ski team. Warm, buzzing, and genuinely stylish.",
          mapId: "resort-centre"
        },
        {
          time: "19:00",
          venue: "Hôtel Daria-I-Nor Lounge",
          detail: "Properly shaken martinis, plush armchairs, occasional live jazz, and a fleeting 90-minute illusion that The Alpine Twelve are sophisticated continental aristocrats.",
          mapId: "spa-wellness"
        },
        {
          time: "21:00",
          venue: "L'Atelier (Avenue des Jeux)",
          detail: "Tapas, great wine list, indoor billiard room and table football that shifts into a lively cocktail bar after 22:00. (Or book La Cabane's night-time piste-basher fondue trip!)",
          mapId: "bar-sphere"
        }
      ]
    }
  },

  barsDirectory: [
    {
      name: "La Folie Douce Alpe d'Huez",
      vibe: "outdoor",
      vibeLabel: "Outdoor Après",
      hours: "09:00 – 17:00 (Party peaks 14:00 – 16:30)",
      price: "€€€",
      location: "Top of Marmottes 1 Lift (2,300m)",
      desc: "The legendary open-air alpine nightclub right above our Les Bergers home sector. DJs, live sax, costumed dancers, and 3,000 skiers bouncing in ski boots.",
      banter: "Ski home straight down Bergers blue at 16:15 — just remember gravity still applies after three vin chauds.",
      mapId: "bar-folie"
    },
    {
      name: "Smithy's Tavern",
      vibe: "music",
      vibeLabel: "Live Music",
      hours: "17:00 – 02:00",
      price: "€€",
      location: "Route du Coulet, Vieil Alpe",
      desc: "25+ years of Alpe d'Huez legend. Great Tex-Mex & burgers early evening, live covers bands from 18:00/21:00, and guaranteed table-dancing by midnight.",
      banter: "Book a 12-person dinner table early, lock down your territory, and let the night happen around you.",
      mapId: "bar-smithys"
    },
    {
      name: "Underground Bar",
      vibe: "pub",
      vibeLabel: "Pub & Sports",
      hours: "14:00 – 02:00",
      price: "€",
      location: "Resort Centre (Beneath Hotel)",
      desc: "London Tube-themed hangout with a sun-trap afternoon terrace, very fair pint prices, and cracking live reggae/rock bands most evenings.",
      banter: "Nothing confuses French locals quite like twelve Brits singing under a 'Piccadilly Line' sign in Isère.",
      mapId: "bar-underground"
    },
    {
      name: "O'Sharkey's Irish Bar",
      vibe: "pub",
      vibeLabel: "Pub & Sports",
      hours: "16:00 – 02:00",
      price: "€",
      location: "Central Alpe d'Huez",
      desc: "Laid-back Irish pub pouring proper Guinness, showing live football/rugby, with pool, foosball, and legendary Thursday 22:30 karaoke.",
      banter: "You can order a pizza next door and eat it at the bar. Peak civilisation.",
      mapId: "bar-osharkeys"
    },
    {
      name: "FreeRide Bar",
      vibe: "pub",
      vibeLabel: "Pub & Sports",
      hours: "16:00 – 02:00",
      price: "€ – €€",
      location: "Main Street, Alpe d'Huez",
      desc: "Stock-market drink pricing on live wall screens! When everyone buys Jägerbombs, beer crashes to €2. Features pool tables, sports, and an infamous toilet slide.",
      banter: "Like the Wolf of Wall Street, except everyone is wearing thermal base layers.",
      mapId: "bar-freeride"
    },
    {
      name: "New Sphere Bar",
      vibe: "music",
      vibeLabel: "Live Music",
      hours: "15:00 – 02:00",
      price: "€€",
      location: "Central Resort (Avenue des Jeux area)",
      desc: "Same family as Dick's Tea Bar. Spacious sunny terrace, good happy hour drink deals, live bands, sports, and uproarious Thursday karaoke.",
      banter: "Ideal 16:45 bridge between coming off the mountain and committing to a full evening out.",
      mapId: "bar-sphere"
    },
    {
      name: "Zoo Bar & L'Igloo Nightclub",
      vibe: "late",
      vibeLabel: "Late Night",
      hours: "Zoo 22:00–03:00 · L'Igloo 00:00–05:00",
      price: "€€€",
      location: "Immeuble Igloo, Route du Coulet",
      desc: "Connected directly to Smithy's Tavern. Zoo Bar brings sweaty seasonaire DJ chaos with free entry; L'Igloo downstairs is the resort's full late-night club.",
      banter: "Enter L'Igloo only if you are emotionally prepared to miss first lifts on Sunday morning.",
      mapId: "bar-smithys"
    },
    {
      name: "Les Caves de l'Alpe",
      vibe: "late",
      vibeLabel: "Late Night",
      hours: "00:00 – 05:00",
      price: "€€",
      location: "Vieil Alpe",
      desc: "Free entry late-night electronic/house club with zero pretension — the final boss of Alpe d'Huez nightlife.",
      banter: "Free entry in a French ski resort is rarer than a friendly Parisian taxi driver.",
      mapId: "bar-smithys"
    },
    {
      name: "La Cabane & Hôtel Daria-I-Nor",
      vibe: "classy",
      vibeLabel: "Classy / Mountain",
      hours: "Après & Evenings (Book ahead)",
      price: "€€€",
      location: "Mountain Piste (La Cabane) / Centre (Daria-I-Nor)",
      desc: "Daria-I-Nor serves five-star cocktails & jazz; La Cabane picks you up by piste basher for a starry mountain fondue feast.",
      banter: "Book one classy evening so we can tell our mums it was a 'cultural alpine trip'.",
      mapId: "spa-wellness"
    }
  ],

  mapLocations: [
    {
      id: "chalet-hq",
      name: "Les Chalets de l'Altiport (OUR HQ)",
      category: "chalet",
      lat: 45.0911,
      lng: 6.0836,
      x: 695,
      y: 298,
      distance: "0m · Base Camp",
      short: "12-person Savoyarde chalet · 1m to piste, fireplace & private sauna",
      desc: "Our 12-person Savoyarde HQ right on the Altiport piste (1m ski-in/ski-out!). Large stone fireplace, satellite TV, fully equipped kitchen, 5 bathrooms, 5 WCs, panoramic balcony, and private sauna."
    },
    {
      id: "lift-marmottes",
      name: "Marmottes 1 Lift & Les Bergers Hub",
      category: "lift",
      lat: 45.0908,
      lng: 6.0785,
      x: 590,
      y: 248,
      distance: "450m from Chalet",
      short: "Goes to: 2,300m La Folie Douce, Bergers Blue & Marmottes 2/3 → Glacier",
      desc: "Our closest morning lift & Day-1 ski hire hub! Marmottes 1 whisks you straight up to 2,300m for La Folie Douce, Bergers Blue, and connects directly to Marmottes 2 & 3 up to 3,060m and the Sarenne glacier."
    },
    {
      id: "lift-alpauris",
      name: "Alpauris Chairlift (Les Bergers)",
      category: "lift",
      lat: 45.0888,
      lng: 6.0798,
      x: 622,
      y: 324,
      distance: "500m from Chalet",
      short: "Goes to: Crosses Sarenne Gorge straight into sunlit Auris-en-Oisans",
      desc: "Iconic double-sided chairlift right near our chalet! Soars across the dramatic Sarenne Gorge directly into the sun-baked Auris-en-Oisans bowl for Fontfroide red, wide blues, and Pump & Drink's self-pour beer taps."
    },
    {
      id: "lift-dmc",
      name: "Grandes Rousses (DMC) Gondola",
      category: "lift",
      lat: 45.0942,
      lng: 6.0708,
      x: 340,
      y: 158,
      distance: "1.1 km · Ski or Shuttle",
      short: "Goes to: 2,700m → Pic Blanc (3,330m), La Sarenne, Le Tunnel & Oz/Vaujany",
      desc: "High-capacity two-stage gondola rocketing up to 2,700m. Connects straight to the Pic Blanc cable car (3,330m) for La Sarenne & Le Tunnel, plus launches Les Rousses & Chamois reds over to Oz 3300 and Vaujany."
    },
    {
      id: "lift-signal",
      name: "Le Signal Télémix",
      category: "lift",
      lat: 45.0933,
      lng: 6.0652,
      x: 165,
      y: 175,
      distance: "1.4 km · Ski-linked",
      short: "Goes to: Signal 2,108m for Signal Red, Marcel's Farm & Villard-Reculas",
      desc: "Fast chair/gondola hybrid climbing to Signal 2,108m. Gateway to Signal Red carving laps, Marcel's Farm fun trail race, and the scenic forest drop down into traditional village Villard-Reculas."
    },
    {
      id: "store-intermarche",
      name: "Intermarché Express (Les Bergers)",
      category: "food",
      lat: 45.0903,
      lng: 6.0772,
      x: 550,
      y: 266,
      distance: "450m · 5 min walk",
      short: "Closest mini-supermarket · fresh bakery, cheeses, booze & chalet delivery",
      desc: "179 Av. des Marmottes (Open daily 07:00–21:00). Compact but super well-stocked local shop with hot morning pastries/baguettes, deli cheese, beers, wine, essentials, and chalet delivery — right next to ski hire."
    },
    {
      id: "store-carrefour",
      name: "Carrefour Montagne",
      category: "food",
      lat: 45.0921,
      lng: 6.0702,
      x: 325,
      y: 268,
      distance: "1.1 km · Free shuttle",
      short: "Biggest town supermarket · widest aisles, best value, open till 22:00",
      desc: "15 Avenue de l'Étendard (Open daily 07:00–22:00). Proper full-range resort supermarket — best selection and fairest prices for a big 12-person grocery & drink shop."
    },
    {
      id: "store-sherpa",
      name: "Sherpa Supermarché (Raclette Loans)",
      category: "food",
      lat: 45.0928,
      lng: 6.0686,
      x: 262,
      y: 238,
      distance: "1.2 km · Free shuttle",
      short: "Alpine regional grocer · butcher/cheese counter + free raclette machine loan",
      desc: "96 Route de la Poste, Galerie des Lacs (Open 08:00–21:00). Mountain-specialist grocer with fresh Savoyarde butcher/cheese counter, wine cellar, and FREE raclette & fondue machine loans."
    },
    {
      id: "store-spar",
      name: "Spar Supermarché",
      category: "food",
      lat: 45.0913,
      lng: 6.0695,
      x: 292,
      y: 298,
      distance: "1.2 km · Main Strip",
      short: "Handy central convenience store on Avenue des Jeux for quick top-ups",
      desc: "205 Avenue des Jeux. Convenient central mini-market right on the main promenade — pricier than Carrefour for a big shop, ideal for snacks, mixers & forgotten morning milk."
    },
    {
      id: "store-artisan",
      name: "La Cave des Alpes (Fromagerie & Wine)",
      category: "food",
      lat: 45.0916,
      lng: 6.0699,
      x: 312,
      y: 282,
      distance: "1.15 km · Avenue des Jeux",
      short: "Artisan Savoyarde cheese, cured saucisson, génépi & mountain wine cellar",
      desc: "154 Avenue des Jeux. Proper traditional French fromagerie & cave — aged Beaufort, melting Reblochon, cured meats & Savoie wines (shuts 12:30–16:00 for the sacred French lunch!)."
    },
    {
      id: "bar-folie",
      name: "La Folie Douce (2,300m)",
      category: "bar",
      lat: 45.0965,
      lng: 6.0938,
      x: 675,
      y: 108,
      distance: "Top of Marmottes 1",
      short: "2pm open-air mountain cabaret, DJs, sax & table-dancing in ski boots",
      desc: "High-altitude outdoor après circus at 2,300m directly above our Les Bergers home sector! DJs, live sax, dancers, champagne sprays from 14:00–16:30 — then glide down Bergers Blue straight home."
    },
    {
      id: "bar-smithys",
      name: "Smithy's Tavern, Zoo Bar & L'Igloo",
      category: "bar",
      lat: 45.0902,
      lng: 6.0672,
      x: 196,
      y: 332,
      distance: "1.25 km · Vieil Alpe",
      short: "Tex-Mex, live covers bands, table dancing + Zoo Bar & 5am L'Igloo club",
      desc: "The golden triangle of Alpe d'Huez nightlife on Route du Coulet. Book Tex-Mex dinner at Smithy's, stay for the live band & table dancing, duck into sweaty Zoo Bar, or descend to L'Igloo nightclub until 5am."
    },
    {
      id: "bar-underground",
      name: "Underground Bar",
      category: "bar",
      lat: 45.0918,
      lng: 6.0692,
      x: 256,
      y: 274,
      distance: "1.15 km · Centre",
      short: "London Tube-themed pub · sunny afternoon terrace, fair pints & live music",
      desc: "Full London Underground signage at 1,860m in France! Sun-drenched afternoon terrace, some of the best-value pints in resort, friendly British vibe, and live reggae/rock bands."
    },
    {
      id: "bar-osharkeys",
      name: "O'Sharkey's Irish Bar",
      category: "bar",
      lat: 45.0910,
      lng: 6.0684,
      x: 230,
      y: 306,
      distance: "1.2 km · Centre",
      short: "Proper Guinness, live rugby/football, pool, pizza-friendly & Thu karaoke",
      desc: "Welcoming Irish pub pouring top-notch Guinness with big screens for Premier League & rugby, pool & foosball, Thursday 22:30 karaoke, and you can bring pizza in from next door."
    },
    {
      id: "bar-sphere",
      name: "New Sphere Bar & L'Atelier",
      category: "bar",
      lat: 45.0915,
      lng: 6.0706,
      x: 344,
      y: 294,
      distance: "1.05 km · Av. des Jeux",
      short: "Sunny happy-hour terrace, live bands & karaoke + wine/tapas at L'Atelier",
      desc: "Sister venue to Dick's Tea Bar with great happy-hour deals, live bands & rowdy Thursday karaoke; L'Atelier next door serves tapas, wine, billiards & cocktails late."
    },
    {
      id: "bar-freeride",
      name: "FreeRide Bar (Stock-Market Drinks)",
      category: "bar",
      lat: 45.0920,
      lng: 6.0714,
      x: 382,
      y: 278,
      distance: "1.0 km · Main Street",
      short: "Live Wall-Street beer price crashes (€2 Kronenbourg!), pool & toilet slide",
      desc: "Big digital boards fluctuate drink prices in real time based on orders — wait for a crash to grab €2 pints! Plus proper pool tables, sports TVs, and an infamous slide to the loos."
    },
    {
      id: "resort-centre",
      name: "Palais des Sports, Pool, Ice Rink & Spa",
      category: "facility",
      lat: 45.0906,
      lng: 6.0715,
      x: 365,
      y: 326,
      distance: "1.2 km · Free Shuttle",
      short: "Heated outdoor pool, leisure centre, spa/sauna zone, ice rink & cinema",
      desc: "Main resort hub on Avenue de Brandes: indoor & heated outdoor swimming pool, wellness/spa zone, outdoor ice rink, climbing wall, cinema, and Le Sporting Bar."
    },
    {
      id: "spa-wellness",
      name: "Alpine Spas — Grandes Rousses & Daria-I-Nor",
      category: "facility",
      lat: 45.0932,
      lng: 6.0728,
      x: 428,
      y: 222,
      distance: "950m · Centre / Signal",
      short: "Luxury mountain spas · heated infinity pools, steam rooms, massages & cocktails",
      desc: "Alpe d'Huez's two flagship luxury spas (open to non-residents with booking): Spa des Alpes at Hôtel Grandes Rousses (alpinotherapy, sauna, hammam & hot tubs) and the 800m² Black Diamond Spa at Hôtel Daria-I-Nor (pools, salt wall, sports massages & five-star cocktail bar!)."
    }
  ],

  skiRuns: [
    // ================= BLACK RUNS (4) =================
    {
      rank: 1,
      name: "La Sarenne — Europe's Longest Black Run",
      difficulty: "black",
      diffLabel: "Black · Expert",
      vibe: "bucket",
      vibeLabel: "Bucket List",
      lengthKm: 16.0,
      verticalM: 1820,
      estMins: 55,
      lift: "Pic Blanc Cable Car (3,330m)",
      desc: "The crown jewel of Alpe d'Huez. Launching from the glacier summit at 3,330m, La Sarenne opens with a steep, exposed high-mountain pitch before sweeping down into the dramatic, untouched Gorges de Sarenne all the way to 1,510m.",
      banter: "16km of pure thigh burn. Keep left at the top unless you want an unscheduled spiritual awakening down Le Tunnel."
    },
    {
      rank: 2,
      name: "Le Tunnel — Through the Mountain",
      difficulty: "black",
      diffLabel: "Black · Expert",
      vibe: "bucket",
      vibeLabel: "Bucket List",
      lengthKm: 3.3,
      verticalM: 850,
      estMins: 30,
      lift: "Pic Blanc Cable Car (3,330m → 3,000m)",
      desc: "One of the most iconic ski features on earth: glide through a lit 200-metre rock tunnel carved straight through the mountain, then emerge onto a jaw-dropping 35° wall of Volkswagen-sized moguls.",
      banter: "Strictly for the brave — or whoever boasted loudest about their parallel turns at Gatwick."
    },
    {
      rank: 3,
      name: "La Fare — Oz–Vaujany Forest Black",
      difficulty: "black",
      diffLabel: "Black · Expert",
      vibe: "trees",
      vibeLabel: "Tree Skiing",
      lengthKm: 4.7,
      verticalM: 720,
      estMins: 28,
      lift: "DMC 2 → Alpette → Chalets Blue",
      desc: "The signature north-facing black of the Vaujany sector. Winding past the frozen Cascade de la Fare waterfall through peaceful pine forest down to 1,100m, it holds crisp snow long after sunny runs soften.",
      banter: "Catch it on fresh morning corduroy and you'll feel like a Winter Olympian (until your quads file a formal grievance)."
    },
    {
      rank: 4,
      name: "Combe Charbonnière — High-Altitude Black",
      difficulty: "black",
      diffLabel: "Black · Expert",
      vibe: "bucket",
      vibeLabel: "Steep & Scenic",
      lengthKm: 3.6,
      verticalM: 640,
      estMins: 22,
      lift: "Pic Blanc / Marmottes 3 (3,060m)",
      desc: "A thrilling, natural high-alpine gully plunging off the upper glacier basin toward Lac Blanc. Less famous than Sarenne or Tunnel, meaning quieter snow, dramatic rock walls, and punchy steep turns.",
      banter: "Drop this name over pints at Smithy's and people will assume you did a season in Chamonix."
    },

    // ================= RED RUNS (4) =================
    {
      rank: 5,
      name: "The Auris-en-Oisans Sunny Safari (Fontfroide)",
      difficulty: "red",
      diffLabel: "Red · Circuit",
      vibe: "cruiser",
      vibeLabel: "Group Cruiser",
      lengthKm: 12.0,
      verticalM: 1100,
      estMins: 75,
      lift: "Alpauris Chairlift (500m from Chalet!)",
      desc: "Board the spectacular double-sided Alpauris chairlift right near our chalet, soar across the Sarenne Gorge to the sun-drenched Auris bowl, carve wide sweeping reds like Fontfroide, and stop at Pump & Drink's self-pour beer taps.",
      banter: "Starts practically from our front door. Self-service beer taps in Auris + sunshine = elite afternoon safari."
    },
    {
      rank: 6,
      name: "Les Rousses → Oz 3300 Grand Descent",
      difficulty: "red",
      diffLabel: "Red · Intermediate",
      vibe: "trees",
      vibeLabel: "Tree Skiing",
      lengthKm: 6.5,
      verticalM: 1350,
      estMins: 40,
      lift: "DMC 1 & 2 (2,700m) → Poutran Return",
      desc: "Drop off DMC 2 at 2,700m onto the rolling Rousses red into Alpette, then weave down the wooded Alpette/Olmet descent right into charming car-free Oz 3300. Grab lunch at L'Île d'Oz en route.",
      banter: "Best skied before noon while the snow is velvety and the French ski schools haven't formed a 40-person snake."
    },
    {
      rank: 7,
      name: "Signal Red Carving Blast",
      difficulty: "red",
      diffLabel: "Red · Intermediate",
      vibe: "cruiser",
      vibeLabel: "Group Cruiser",
      lengthKm: 2.8,
      verticalM: 340,
      estMins: 15,
      lift: "Le Signal Télémix (2,108m)",
      desc: "A punchy, sustained, often surprisingly quiet red piste running directly beneath the Signal lift. Consistently pitched from top to bottom — an absolute dream for fast, high-edge carving laps.",
      banter: "Warning: you are directly under the chairlift. Do not stack it in front of a French family eating Haribo."
    },
    {
      rank: 8,
      name: "Chamois — DMC High-Mountain Red",
      difficulty: "red",
      diffLabel: "Red · Intermediate",
      vibe: "bucket",
      vibeLabel: "High Panoramic",
      lengthKm: 4.1,
      verticalM: 610,
      estMins: 22,
      lift: "DMC 2 (2,700m)",
      desc: "Wide, rolling high-altitude red dropping off the DMC summit ridge with jaw-dropping views across the Écrins massif. Great natural rollers and plenty of width to let the skis run.",
      banter: "Zero trees, 100% sunshine, and feels twice as fast as you're actually going."
    },

    // ================= BLUE RUNS (4) =================
    {
      rank: 9,
      name: "Les Chalets Blue Cruise (Vaujany)",
      difficulty: "blue",
      diffLabel: "Blue · All-Rounder",
      vibe: "cruiser",
      vibeLabel: "Group Cruiser",
      lengthKm: 5.2,
      verticalM: 600,
      estMins: 30,
      lift: "Alpette Cable Car / Clos Giraud",
      desc: "Arguably the most satisfying group cruise in the entire Grand Domaine: wide alpine bowls at the top, scenic lunch spots mid-way, and a fun fast schuss finish down into Montfrais/Vaujany.",
      banter: "The one run all 12 of us can actually ski together without losing three people to a wrong turn."
    },
    {
      rank: 10,
      name: "Bergers Morning Warm-Up & Folie Drop-In",
      difficulty: "blue",
      diffLabel: "Blue · Home Run",
      vibe: "apres",
      vibeLabel: "Après Adjacent",
      lengthKm: 3.5,
      verticalM: 450,
      estMins: 20,
      lift: "Marmottes 1 (450m from Chalet)",
      desc: "Our backyard classic! Take Marmottes 1 at 09:00 for a breezy leg-warmer straight back to Les Bergers — then repeat it at 16:15 as the legendary, slightly wobbly ski-home run from La Folie Douce to our chalet door.",
      banter: "At 09:00 it's pristine perfection. At 16:15 it's an obstacle course of Dutch guys in neon onesies."
    },
    {
      rank: 11,
      name: "Villard-Reculas Village & Tree Escape",
      difficulty: "blue",
      diffLabel: "Blue · Scenic Loop",
      vibe: "trees",
      vibeLabel: "Tree Skiing",
      lengthKm: 8.0,
      verticalM: 650,
      estMins: 50,
      lift: "Signal (2,108m) → Le Villarais Return",
      desc: "Slip over the shoulder of Signal down tranquil, sheltered forest blues into authentic 1,500m Savoyarde village Villard-Reculas. Hands-down the best sector in the resort on snowy or low-visibility whiteout days.",
      banter: "Peaceful, traditional, and completely free of booming Euro-trance — a brief 45-minute reset for the soul."
    },
    {
      rank: 12,
      name: "Edelweiss — Vaujany Step-Up Blue",
      difficulty: "blue",
      diffLabel: "Blue · Fast Cruiser",
      vibe: "cruiser",
      vibeLabel: "Group Cruiser",
      lengthKm: 3.8,
      verticalM: 420,
      estMins: 18,
      lift: "Vallonnets Chairlift (Montfrais)",
      desc: "A lively, slightly sportier blue in the Vaujany sector — brilliant confidence-builder for anyone stepping up from blues to reds, finishing with an exhilarating fast tuck at the bottom.",
      banter: "Quiet, silky snow and zero lift queues while everyone else crowds Alpe d'Huez centre."
    },

    // ================= GREEN RUNS (4) =================
    {
      rank: 13,
      name: "Marcel's Farm Fun Trail",
      difficulty: "green",
      diffLabel: "Green · Fun Trail",
      vibe: "apres",
      vibeLabel: "Group Race",
      lengthKm: 2.0,
      verticalM: 250,
      estMins: 15,
      lift: "Le Signal Télémix (2,108m)",
      desc: "A 2km boardercross-style playground packed with banked corners, rolling whoops, snow tunnels, cow slaloms, and a finishing bell to smack with your ski pole.",
      banter: "Official Alpine Twelve Time Trial venue. Slowest time buys the first round of pints at Smithy's."
    },
    {
      rank: 14,
      name: "Chez Roger Fun Trail (Les Bergers)",
      difficulty: "green",
      diffLabel: "Green · Fun Trail",
      vibe: "apres",
      vibeLabel: "Doorstep Fun",
      lengthKm: 1.8,
      verticalM: 190,
      estMins: 12,
      lift: "Les Bergers / Romains (450m away)",
      desc: "Right beside our home Les Bergers hub! Interactive themed green packed with snow tunnels, rollers, and gentle banked turns — awesome silly warm-up or late-afternoon cooldown.",
      banter: "Mind your helmet in the tunnels — French snow architects build them strictly for 7-year-olds."
    },
    {
      rank: 15,
      name: "Carrelet — High-Altitude Lake Green",
      difficulty: "green",
      diffLabel: "Green · Scenic",
      vibe: "cruiser",
      vibeLabel: "Snow-Sure View",
      lengthKm: 2.4,
      verticalM: 220,
      estMins: 15,
      lift: "Alpette / Carrelet Lift (Oz–Vaujany)",
      desc: "Gorgeously scenic, ultra snow-sure green overlooking frozen Lac Carrelet on the Alpette plateau, ending right near L'Alpette chez Passoud for homemade mountain pastries.",
      banter: "Proof that a green run can still serve five-star high-mountain views (and zero terror)."
    },
    {
      rank: 16,
      name: "Altiport & Rif Nel Hangover Cruisers",
      difficulty: "green",
      diffLabel: "Green · Doorstep",
      vibe: "cruiser",
      vibeLabel: "Morning Gentle",
      lengthKm: 3.0,
      verticalM: 210,
      estMins: 16,
      lift: "Ski-out 1m from Les Chalets de l'Altiport!",
      desc: "Alpe d'Huez's famous ultra-wide, sunlit plateau greens starting literally 1 metre outside our chalet door and sweeping down past the Altiport runway and Rif Nel into the resort.",
      banter: "Medically recommended after a Thursday night at Smithy's Tavern and L'Igloo."
    }
  ],

  topTrumpsPlayers: [
    {
      id: "moz",
      name: "Moz",
      subtitle: "The Alpine Kombatant",
      skiing: 10,
      apres: 5.5,
      whinge: 8,
      bottle: 7.5,
      cardImg: "assets/tt_moz.jpg",
      faceImg: "assets/face_moz.png",
      provisional: false,
      specialMove: "Après Avalanche"
    },
    {
      id: "dicko",
      name: "Dicko",
      subtitle: "The Alpine Kombatant",
      skiing: 7,
      apres: 7.5,
      whinge: 8,
      bottle: 7.5,
      cardImg: "assets/tt_dicko.jpg",
      faceImg: "assets/face_dicko.png",
      provisional: false,
      specialMove: "Après Avalanche"
    },
    {
      id: "fev",
      name: "Fev",
      subtitle: "The Alpine Kombatant",
      skiing: 7,
      apres: 9,
      whinge: 3,
      bottle: 8.5,
      cardImg: "assets/tt_fev.jpg",
      faceImg: "assets/face_fev.png",
      provisional: false,
      specialMove: "Après Avalanche"
    },
    {
      id: "cammers",
      name: "Cammers",
      subtitle: "The Alpine Kombatant",
      skiing: 6.5,
      apres: 7,
      whinge: 7.5,
      bottle: 6,
      cardImg: "assets/tt_cammers.jpg",
      faceImg: "assets/face_cammers.png",
      provisional: false,
      specialMove: "Après Avalanche"
    },
    {
      id: "legg",
      name: "Legg",
      subtitle: "The Alpine Kombatant",
      skiing: 6,
      apres: 6,
      whinge: 8.5,
      bottle: 8,
      cardImg: "assets/tt_legg.jpg",
      faceImg: "assets/face_legg.png",
      provisional: false,
      specialMove: "Après Avalanche"
    },
    {
      id: "anton",
      name: "Anton",
      subtitle: "The Alpine Kombatant",
      skiing: 4,
      apres: 10,
      whinge: 7,
      bottle: 7,
      cardImg: "assets/tt_anton.jpg",
      faceImg: "assets/face_anton.png",
      provisional: false,
      specialMove: "Après Avalanche"
    },
    {
      id: "kurt",
      name: "Kurt",
      subtitle: "The Alpine Kombatant",
      skiing: 6,
      apres: 8,
      whinge: 6,
      bottle: 6,
      cardImg: "assets/tt_kurt.jpg",
      faceImg: "assets/face_kurt.png",
      provisional: false,
      specialMove: "Après Avalanche"
    },
    {
      id: "woolley",
      name: "Woolley",
      subtitle: "The Alpine Kombatant",
      skiing: 9,
      apres: 5,
      whinge: 4,
      bottle: 5,
      cardImg: "assets/tt_woolley.jpg",
      faceImg: "assets/face_woolley.png",
      provisional: false,
      specialMove: "Après Avalanche"
    },
    {
      id: "mole",
      name: "Mole",
      subtitle: "The Alpine Kombatant",
      skiing: 5.5,
      apres: 6,
      whinge: 5,
      bottle: 6,
      cardImg: "assets/tt_mole.jpg",
      faceImg: "assets/face_mole.png",
      provisional: false,
      specialMove: "Après Avalanche"
    },
    {
      id: "will",
      name: "Will",
      subtitle: "The Alpine Kombatant",
      skiing: 2,
      apres: 8.5,
      whinge: 6.5,
      bottle: 8,
      cardImg: "assets/tt_will.jpg",
      faceImg: "assets/face_will.png",
      provisional: false,
      specialMove: "Après Avalanche"
    },
    {
      id: "wardy",
      name: "Wardy",
      subtitle: "The Alpine Kombatant",
      skiing: 5,
      apres: 5,
      whinge: 5,
      bottle: 5,
      cardImg: "assets/tt_wardy.jpg",
      faceImg: "assets/face_wardy.png",
      provisional: false,
      specialMove: "Après Avalanche"
    },
    {
      id: "jack",
      name: "Jack",
      subtitle: "The Alpine Kombatant",
      skiing: 0,
      apres: 5,
      whinge: 5,
      bottle: 5,
      cardImg: "assets/tt_jack.jpg",
      faceImg: "assets/face_jack.png",
      provisional: false,
      specialMove: "Après Avalanche"
    }
  ],

  /* ================= 3D ROUTE EXPLORER (TOP 10 DESTINATIONS) ================= */
  route3dDestinations: [
    {
      id: "bar-folie",
      name: "La Folie Douce (2,300m)",
      shortName: "La Folie Douce",
      icon: "🍾",
      category: "bar",
      lat: 45.0965,
      lng: 6.0938,
      elevM: 2300,
      tagline: "Open-air mountain cabaret, DJs, sax & table dancing above Les Bergers."
    },
    {
      id: "chalet-hq",
      name: "Les Chalets de l'Altiport (Our Chalet)",
      shortName: "Our Chalet",
      icon: "🏠",
      category: "chalet",
      lat: 45.0911,
      lng: 6.0836,
      elevM: 1910,
      tagline: "12-person Savoyarde HQ · 1m ski-in/ski-out, fireplace & private sauna."
    },
    {
      id: "pic-blanc",
      name: "Pic Blanc Summit (3,330m · La Sarenne)",
      shortName: "Pic Blanc (3,330m)",
      icon: "🏔️",
      category: "lift",
      lat: 45.1279,
      lng: 6.1268,
      elevM: 3330,
      tagline: "Glacier roof of Alpe d'Huez — launch point for La Sarenne & Le Tunnel."
    },
    {
      id: "lift-marmottes",
      name: "Marmottes 1 Lift & Les Bergers Hub",
      shortName: "Marmottes 1 / Bergers",
      icon: "🚡",
      category: "lift",
      lat: 45.0908,
      lng: 6.0785,
      elevM: 1850,
      tagline: "Our closest morning lift (450m) & Day-1 ski hire base camp."
    },
    {
      id: "lift-dmc",
      name: "Grandes Rousses (DMC) Gondola",
      shortName: "DMC Gondola",
      icon: "🚡",
      category: "lift",
      lat: 45.0942,
      lng: 6.0708,
      elevM: 1860,
      tagline: "Two-stage rocket gondola straight up to 2,700m & Pic Blanc link."
    },
    {
      id: "bar-smithys",
      name: "Smithy's Tavern, Zoo Bar & L'Igloo",
      shortName: "Smithy's & L'Igloo",
      icon: "🍺",
      category: "bar",
      lat: 45.0902,
      lng: 6.0672,
      elevM: 1815,
      tagline: "Vieil Alpe nightlife triangle: Tex-Mex, live bands & 5am clubbing."
    },
    {
      id: "bar-underground",
      name: "Underground Bar & O'Sharkey's",
      shortName: "Underground / O'Sharkey's",
      icon: "🚇",
      category: "bar",
      lat: 45.0918,
      lng: 6.0692,
      elevM: 1850,
      tagline: "London Tube-themed pub pints & Irish Guinness on central strip."
    },
    {
      id: "bar-freeride",
      name: "FreeRide Bar (Stock-Market Pints)",
      shortName: "FreeRide Bar",
      icon: "📈",
      category: "bar",
      lat: 45.0920,
      lng: 6.0714,
      elevM: 1855,
      tagline: "Wall-Street beer crashes (€2 Kronenbourg), pool & toilet slide."
    },
    {
      id: "store-intermarche",
      name: "Intermarché Express (Les Bergers)",
      shortName: "Intermarché Express",
      icon: "🛒",
      category: "food",
      lat: 45.0903,
      lng: 6.0772,
      elevM: 1845,
      tagline: "Closest supermarket for morning baguettes, cheese & Kronenbourg."
    },
    {
      id: "resort-centre",
      name: "Palais des Sports, Pool & Alpine Spas",
      shortName: "Pool, Rink & Spas",
      icon: "🧖",
      category: "facility",
      lat: 45.0906,
      lng: 6.0715,
      elevM: 1840,
      tagline: "Heated outdoor pool, ice rink, wellness zone & Grandes Rousses Spa."
    }
  ],

  route3dWaypoints: [
    { id: "wp-bergers-blue", name: "Bergers Upper Crest", lat: 45.0942, lng: 6.0882, elevM: 2120 },
    { id: "wp-altiport-piste", name: "Altiport Piste Junction", lat: 45.0920, lng: 6.0818, elevM: 1925 },
    { id: "wp-marmottes-2", name: "Marmottes 2 Station (2,800m)", lat: 45.1072, lng: 6.1065, elevM: 2800 },
    { id: "wp-sarenne-col", name: "Glacier Ridge (3,060m)", lat: 45.1180, lng: 6.1190, elevM: 3060 },
    { id: "wp-dmc-2700", name: "DMC Mid-Top (2,700m)", lat: 45.1135, lng: 6.0985, elevM: 2700 },
    { id: "wp-route-altiport", name: "Route de l'Altiport", lat: 45.0910, lng: 6.0748, elevM: 1852 },
    { id: "wp-av-jeux", name: "Avenue des Jeux", lat: 45.0915, lng: 6.0705, elevM: 1848 }
  ],

  route3dEdges: [
    // Folie Douce ⇄ Chalet (Signature ski-in downhill!)
    {
      from: "bar-folie",
      to: "wp-bergers-blue",
      mode: "ski",
      distKm: 0.72,
      mins: 3,
      label: "Bergers Blue (Upper)",
      color: "#0ea5e9",
      via: [[6.0920, 45.0956, 2240], [6.0901, 45.0949, 2175]]
    },
    {
      from: "wp-bergers-blue",
      to: "wp-altiport-piste",
      mode: "ski",
      distKm: 0.68,
      mins: 3,
      label: "Altiport Link Piste",
      color: "#22c55e",
      via: [[6.0860, 45.0933, 2035], [6.0838, 45.0925, 1965]]
    },
    {
      from: "wp-altiport-piste",
      to: "chalet-hq",
      mode: "ski",
      distKm: 0.24,
      mins: 1,
      label: "Ski-In to Chalet Door (1m!)",
      color: "#16a34a",
      via: [[6.0828, 45.0916, 1918]]
    },
    // Chalet → Marmottes 1 → Folie Douce (Morning lift up)
    {
      from: "chalet-hq",
      to: "wp-altiport-piste",
      mode: "ski",
      distKm: 0.24,
      mins: 2,
      label: "Out the Door onto Altiport",
      color: "#22c55e",
      via: [[6.0827, 45.0915, 1918]]
    },
    {
      from: "wp-altiport-piste",
      to: "lift-marmottes",
      mode: "ski",
      distKm: 0.36,
      mins: 2,
      label: "Glide to Marmottes 1",
      color: "#22c55e",
      via: [[6.0802, 45.0913, 1882]]
    },
    {
      from: "lift-marmottes",
      to: "wp-bergers-blue",
      mode: "lift",
      distKm: 0.92,
      mins: 6,
      label: "Marmottes 1 Gondola",
      color: "#f59e0b",
      via: [[6.0830, 45.0924, 1975]]
    },
    {
      from: "wp-bergers-blue",
      to: "bar-folie",
      mode: "lift",
      distKm: 0.65,
      mins: 4,
      label: "Marmottes 1 Upper Span",
      color: "#f59e0b",
      via: [[6.0912, 45.0954, 2215]]
    },
    {
      from: "wp-bergers-blue",
      to: "lift-marmottes",
      mode: "ski",
      distKm: 0.95,
      mins: 4,
      label: "Bergers Blue Home Run",
      color: "#0ea5e9",
      via: [[6.0835, 45.0926, 1995]]
    },
    // Chalet ⇄ Les Bergers / Intermarché
    {
      from: "chalet-hq",
      to: "lift-marmottes",
      mode: "walk",
      distKm: 0.45,
      mins: 6,
      label: "Walk down to Les Bergers",
      color: "#8b5cf6",
      via: [[6.0810, 45.0909, 1880]]
    },
    {
      from: "lift-marmottes",
      to: "chalet-hq",
      mode: "walk",
      distKm: 0.45,
      mins: 8,
      label: "Walk up to Chalet",
      color: "#8b5cf6",
      via: [[6.0810, 45.0909, 1880]]
    },
    {
      from: "lift-marmottes",
      to: "store-intermarche",
      mode: "walk",
      distKm: 0.14,
      mins: 2,
      label: "Stroll to Intermarché",
      color: "#8b5cf6",
      via: []
    },
    {
      from: "store-intermarche",
      to: "lift-marmottes",
      mode: "walk",
      distKm: 0.14,
      mins: 2,
      label: "Back to Marmottes Hub",
      color: "#8b5cf6",
      via: []
    },
    // Chalet / Bergers ⇄ Town Centre & Bars (Free Shuttle & Walk)
    {
      from: "chalet-hq",
      to: "wp-route-altiport",
      mode: "shuttle",
      distKm: 0.72,
      mins: 4,
      label: "Free Shuttle from Altiport",
      color: "#ec4899",
      via: [[6.0792, 45.0912, 1878]]
    },
    {
      from: "wp-route-altiport",
      to: "chalet-hq",
      mode: "shuttle",
      distKm: 0.72,
      mins: 5,
      label: "Free Shuttle up to Chalet",
      color: "#ec4899",
      via: [[6.0792, 45.0912, 1878]]
    },
    {
      from: "lift-marmottes",
      to: "wp-route-altiport",
      mode: "shuttle",
      distKm: 0.32,
      mins: 2,
      label: "Bergers → Centre Shuttle",
      color: "#ec4899",
      via: []
    },
    {
      from: "wp-route-altiport",
      to: "lift-marmottes",
      mode: "shuttle",
      distKm: 0.32,
      mins: 2,
      label: "Centre → Bergers Shuttle",
      color: "#ec4899",
      via: []
    },
    {
      from: "wp-route-altiport",
      to: "resort-centre",
      mode: "shuttle",
      distKm: 0.30,
      mins: 2,
      label: "Avenue de Brandes",
      color: "#ec4899",
      via: []
    },
    {
      from: "resort-centre",
      to: "wp-route-altiport",
      mode: "shuttle",
      distKm: 0.30,
      mins: 2,
      label: "Route de l'Altiport",
      color: "#ec4899",
      via: []
    },
    {
      from: "resort-centre",
      to: "bar-freeride",
      mode: "walk",
      distKm: 0.18,
      mins: 3,
      label: "Walk to Main Strip",
      color: "#8b5cf6",
      via: []
    },
    {
      from: "bar-freeride",
      to: "resort-centre",
      mode: "walk",
      distKm: 0.18,
      mins: 3,
      label: "Walk to Palais des Sports",
      color: "#8b5cf6",
      via: []
    },
    {
      from: "bar-freeride",
      to: "wp-av-jeux",
      mode: "walk",
      distKm: 0.12,
      mins: 2,
      label: "Avenue des Jeux",
      color: "#8b5cf6",
      via: []
    },
    {
      from: "wp-av-jeux",
      to: "bar-freeride",
      mode: "walk",
      distKm: 0.12,
      mins: 2,
      label: "Avenue des Jeux",
      color: "#8b5cf6",
      via: []
    },
    {
      from: "wp-av-jeux",
      to: "bar-underground",
      mode: "walk",
      distKm: 0.14,
      mins: 2,
      label: "Stroll to Underground",
      color: "#8b5cf6",
      via: []
    },
    {
      from: "bar-underground",
      to: "wp-av-jeux",
      mode: "walk",
      distKm: 0.14,
      mins: 2,
      label: "Avenue des Jeux",
      color: "#8b5cf6",
      via: []
    },
    {
      from: "bar-underground",
      to: "bar-smithys",
      mode: "walk",
      distKm: 0.28,
      mins: 4,
      label: "Route du Coulet → Vieil Alpe",
      color: "#8b5cf6",
      via: [[6.0680, 45.0910, 1832]]
    },
    {
      from: "bar-smithys",
      to: "bar-underground",
      mode: "walk",
      distKm: 0.28,
      mins: 5,
      label: "Walk back to Centre",
      color: "#8b5cf6",
      via: [[6.0680, 45.0910, 1832]]
    },
    {
      from: "bar-underground",
      to: "lift-dmc",
      mode: "walk",
      distKm: 0.34,
      mins: 5,
      label: "Up to DMC Gondola",
      color: "#8b5cf6",
      via: [[6.0699, 45.0931, 1854]]
    },
    {
      from: "lift-dmc",
      to: "bar-underground",
      mode: "walk",
      distKm: 0.34,
      mins: 4,
      label: "Down to Underground",
      color: "#8b5cf6",
      via: [[6.0699, 45.0931, 1854]]
    },
    {
      from: "bar-freeride",
      to: "lift-dmc",
      mode: "walk",
      distKm: 0.28,
      mins: 4,
      label: "Walk to DMC Base",
      color: "#8b5cf6",
      via: []
    },
    {
      from: "lift-dmc",
      to: "bar-freeride",
      mode: "walk",
      distKm: 0.28,
      mins: 4,
      label: "Stroll to FreeRide",
      color: "#8b5cf6",
      via: []
    },
    // High Mountain: Pic Blanc (3,330m) ⇄ DMC ⇄ Folie Douce
    {
      from: "lift-dmc",
      to: "wp-dmc-2700",
      mode: "lift",
      distKm: 3.1,
      mins: 11,
      label: "Grandes Rousses DMC Gondola",
      color: "#f59e0b",
      via: [[6.0822, 45.1028, 2240], [6.0910, 45.1088, 2510]]
    },
    {
      from: "wp-dmc-2700",
      to: "lift-dmc",
      mode: "ski",
      distKm: 3.4,
      mins: 12,
      label: "Les Jeux / Chamois Red",
      color: "#ef4444",
      via: [[6.0890, 45.1060, 2430], [6.0785, 45.0995, 2110]]
    },
    {
      from: "wp-dmc-2700",
      to: "pic-blanc",
      mode: "lift",
      distKm: 2.9,
      mins: 9,
      label: "Pic Blanc Cable Car",
      color: "#f59e0b",
      via: [[6.1095, 45.1205, 2980], [6.1190, 45.1246, 3190]]
    },
    {
      from: "pic-blanc",
      to: "wp-dmc-2700",
      mode: "ski",
      distKm: 3.5,
      mins: 14,
      label: "Pic Blanc → 2,700m Descent",
      color: "#ef4444",
      via: [[6.1155, 45.1230, 3110], [6.1055, 45.1180, 2910]]
    },
    {
      from: "bar-folie",
      to: "wp-marmottes-2",
      mode: "lift",
      distKm: 1.7,
      mins: 7,
      label: "Marmottes 2 Gondola",
      color: "#f59e0b",
      via: [[6.1005, 45.1020, 2560]]
    },
    {
      from: "wp-marmottes-2",
      to: "wp-sarenne-col",
      mode: "lift",
      distKm: 1.6,
      mins: 8,
      label: "Marmottes 3 Cable Car",
      color: "#f59e0b",
      via: [[6.1130, 45.1130, 2945]]
    },
    {
      from: "wp-sarenne-col",
      to: "pic-blanc",
      mode: "lift",
      distKm: 1.4,
      mins: 6,
      label: "Glacier Ridge to Pic Blanc",
      color: "#f59e0b",
      via: [[6.1235, 45.1230, 3210]]
    },
    {
      from: "pic-blanc",
      to: "wp-sarenne-col",
      mode: "ski",
      distKm: 1.6,
      mins: 7,
      label: "Glacier Summit Pitch (Black)",
      color: "#1e293b",
      via: [[6.1245, 45.1225, 3190]]
    },
    {
      from: "wp-sarenne-col",
      to: "wp-marmottes-2",
      mode: "ski",
      distKm: 1.8,
      mins: 7,
      label: "Upper Sarenne / Glacier Red",
      color: "#ef4444",
      via: [[6.1135, 45.1120, 2925]]
    },
    {
      from: "wp-marmottes-2",
      to: "bar-folie",
      mode: "ski",
      distKm: 2.0,
      mins: 8,
      label: "Promontoire → Folie Douce",
      color: "#0ea5e9",
      via: [[6.1010, 45.1010, 2530]]
    },
    {
      from: "wp-dmc-2700",
      to: "wp-bergers-blue",
      mode: "ski",
      distKm: 2.4,
      mins: 9,
      label: "Clocher de Macle → Bergers",
      color: "#0ea5e9",
      via: [[6.0935, 45.1045, 2410], [6.0908, 45.0985, 2245]]
    },
    {
      from: "wp-dmc-2700",
      to: "wp-marmottes-2",
      mode: "ski",
      distKm: 1.0,
      mins: 4,
      label: "Cross-Ridge Link",
      color: "#0ea5e9",
      via: [[6.1025, 45.1105, 2765]]
    }
  ],

  route3dPresets: [
    { label: "🍾 Folie Douce → Chalet", from: "bar-folie", to: "chalet-hq" },
    { label: "🏔️ Pic Blanc → Chalet", from: "pic-blanc", to: "chalet-hq" },
    { label: "🏠 Chalet → Folie Douce", from: "chalet-hq", to: "bar-folie" },
    { label: "🏠 Chalet → Smithy's", from: "chalet-hq", to: "bar-smithys" },
    { label: "🏔️ Pic Blanc → Folie Douce", from: "pic-blanc", to: "bar-folie" }
  ],

  route3dNotes: {
    "bar-folie->chalet-hq": "16:30 champagne legs? Click into Bergers Blue right below the terrace, hang left above Les Bergers, and cruise onto the Altiport green straight to 1 metre from our front door. Zero shuttle required!",
    "chalet-hq->bar-folie": "Click in 1m from the chalet, drop 450m to Marmottes 1, ride straight up to 2,300m, and secure a terrace table before the sax player starts!",
    "pic-blanc->chalet-hq": "The monster 1,420m vertical leg-burner: drop off the Pic Blanc glacier, roar down past Marmottes 2, wave at Folie Douce, and ski right up to the sauna door.",
    "chalet-hq->bar-smithys": "Hop on the free resort shuttle at Altiport, roll past Palais des Sports & Avenue des Jeux, and drop straight into Tex-Mex, live bands & table dancing at Smithy's.",
    "bar-smithys->chalet-hq": "After 2am, skip the icy uphill walk — grab a local taxi between 4–6 mates right back up Route de l'Altiport so everyone keeps both ankles intact.",
    "pic-blanc->bar-folie": "Pure summit-to-après perfection: glacier snow at 3,330m straight down into a 2pm pint and DJ set on the Folie Douce terrace."
  }
};
