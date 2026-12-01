(function () {
  'use strict';

  const PHOTO = {
    goa: 'assets/img/editorial/hero-goa-utorda.webp',
    jaipur: '1477587458883-47145ed94245',
    udaipur: '1695956353120-54ce5e91632b',
    mussoorie: '1626621341517-bbf3d9990a23',
    shimla: '1597074866923-dc0589150358',
    amritsar: '1514222134-b57cbb8ce073',
    varanasi: '1665680878111-9d14f3745a9e',
    rishikesh: '1718383538820-524dd564fd06',
    corbett: '1561731216-c3a4d99437d5',
    bengaluru: 'assets/img/editorial/hero-bangalore-hrob.webp',
    mysore: 'assets/img/editorial/hero-mysore-brindavan.webp',
    hampi: 'assets/img/hotels/royal-orchid-central-kireeti-hampi/00-primary.webp',
    coorg: '1710612198146-77512950a4b7',
    hyderabad: '1551161242-b5af797b7233',
    kolkata: '1558431382-27e303142255',
    puri: '1507525428034-b723cf961d3e',
    gangtok: '1544735716-392fe2489ffa',
    mumbai: '1570168007204-dfb528c6958f',
    pune: 'assets/img/hotels/royal-orchid-central-pune/00-primary.webp',
    gir: '1546182990-dffeafbe841d',
    vadodara: 'assets/img/editorial/hero-vadodara-palace.webp',
    dwarka: '1609766418204-94aae0ecfdfc',
    nepal: '1544735716-392fe2489ffa',
    srilanka: '1566296314736-6eaac1ca0cb9',

    hotelExterior: '1542314831-068cd1dbfeeb',
    hotelPool: '1566073771259-6a8506099945',
    resortPool: '1520250497591-112f2f40a3f4',
    hotelFacade: '1571896349842-33c89424de2d',
    hotelNight: '1551882547-ff40c63fe5fa',
    lobby: '1564501049412-61c2a3083791',
    hotelBuilding: '1455587734955-081b22074882',
    resortVilla: '1584132967334-10e028bd69f7',
    room1: '1582719478250-c89cae4dc85b',
    room2: '1590490360182-c33d57733427',
    room3: '1611892440504-42a792e24d32',
    room4: '1631049307264-da0ec9d70304',
    room5: '1578683010236-d716f9a3f461',
    dine1: '1414235077428-338989a2e8c0',
    dine2: '1517248135467-4c7edcad34c4',
    dine3: '1559339352-11d035aa65de',
    spa: '1544161515-4ab6ce6db874',
    wedding1: '1519741497674-611481863552',
    wedding2: '1465495976277-4387d4b0b4c6',
    wedding3: '1511285560929-80b456fea0bc',
    wedding4: '1519225421980-715cb0215aed',
    meeting: '1540575467063-178a50c2df87',
    mountains: '1506905925346-21bda4d32df4',
    lake: '1501785888041-af3ef285b470',
    forest: '1469474968028-56623f02e42e'
  };

  const img = (key, w = 1400) => {
    const s = PHOTO[key] || key;
    if (s.startsWith('assets/') || s.startsWith('/')) return s;
    if (s.startsWith('http')) return `${s}?width=${w}`;
    return `https://images.unsplash.com/photo-${s}?auto=format&fit=crop&w=${w}&q=75`;
  };

  const regions = [
    { id: 'north', name: 'North' },
    { id: 'south', name: 'South' },
    { id: 'east', name: 'East' },
    { id: 'west', name: 'West' },
    { id: 'international', name: 'International' }
  ];

  const experiences = [
    { id: 'business', name: 'Business', title: 'Business Hotels', icon: 'bi-briefcase', image: img('meeting'), blurb: 'Central addresses, boardrooms, fast Wi-Fi and late check-outs for people who travel to get things done.' },
    { id: 'leisure', name: 'Leisure', title: 'Holiday Escapes', icon: 'bi-sun', image: img('resortPool'), blurb: 'Beaches, hill stations and garden resorts made for slow mornings and long lunches.' },
    { id: 'wedding', name: 'Wedding', title: 'Weddings & Celebrations', icon: 'bi-heart', image: img('wedding1'), blurb: 'Lawns, ballrooms and beachfronts with planners who take care of every detail.' },
    { id: 'wildlife', name: 'Wildlife', title: 'Wildlife Retreats', icon: 'bi-binoculars', image: img('corbett'), blurb: 'Jungle stays at the edge of Ranthambore, Kabini, Gir, Corbett and Chitwan.' },
    { id: 'spiritual', name: 'Spiritual', title: 'Spiritual Journeys', icon: 'bi-brightness-alt-high', image: img('varanasi'), blurb: 'Stay close to Amritsar, Varanasi, Haridwar, Rishikesh, Dwarka and Puri.' },
    { id: 'historical', name: 'Historical', title: 'Heritage & History', icon: 'bi-bank', image: img('hampi'), blurb: 'Wake up near the palaces of Mysore, the ruins of Hampi and the forts of Jaipur.' }
  ];

  const destinations = [
    {
      id: 'jaipur', name: 'Jaipur', state: 'Rajasthan', region: 'north', lat: 26.91, lon: 75.79,
      types: ['business', 'leisure', 'wedding', 'historical'], image: img('jaipur'),
      tagline: 'Pink sandstone, royal forts and bazaars that glow at dusk.',
      story: 'Jaipur wears its history openly. Amber Fort watches over the hills, the Hawa Mahal catches the breeze for the old city, and the bazaars still sell block prints and gemstones as they have for centuries. Stay near the airport for business, or close to the old city to explore on foot.',
      highlights: [
        ['Amber Fort at sunrise', 'Arrive early to walk the ramparts before the crowds.'],
        ['Hawa Mahal and the old city', 'Photograph the honeycomb facade, then wander Johari Bazaar.'],
        ['City Palace', 'Royal courtyards, museums and the famous peacock gate.'],
        ['Block-print workshops', 'Watch Sanganer artisans at work just outside the city.']
      ],
      bestTime: 'October to March', gettingThere: 'Jaipur International Airport'
    },
    {
      id: 'udaipur', name: 'Udaipur', state: 'Rajasthan', region: 'north', lat: 24.58, lon: 73.71,
      types: ['leisure', 'wedding', 'historical'], image: img('udaipur'),
      tagline: 'The city of lakes, where palaces float on still water.',
      story: 'Udaipur is Rajasthan at its most romantic. Whitewashed palaces rise from Lake Pichola, rooftop cafes look out over the water, and the Aravalli hills turn gold at sunset. It is a natural setting for weddings and slow, unhurried holidays.',
      highlights: [
        ['Boat ride on Lake Pichola', 'Glide past Jag Mandir and the Lake Palace at golden hour.'],
        ['City Palace', 'The largest palace complex in Rajasthan, layered with courtyards.'],
        ['Sajjangarh at sunset', 'The Monsoon Palace has the best view over the lakes.'],
        ['Bagore ki Haveli', 'An evening of Rajasthani folk dance by the water.']
      ],
      bestTime: 'September to March', gettingThere: 'Maharana Pratap Airport'
    },
    {
      id: 'mussoorie', name: 'Mussoorie', state: 'Uttarakhand', region: 'north', lat: 30.46, lon: 78.07,
      types: ['leisure', 'wedding'], image: img('mussoorie'),
      tagline: 'Queen of the hills, with Himalayan views at every bend.',
      story: 'Perched above the Doon Valley, Mussoorie mixes colonial charm with mountain air. Walk Mall Road for street food, climb to Lal Tibba for snow-peak views, or simply sit back as the clouds roll through the deodars.',
      highlights: [
        ['Mall Road stroll', 'Cafes, bookshops and the ropeway to Gun Hill.'],
        ['Kempty Falls', 'A short drive to cascades popular for a summer splash.'],
        ['Lal Tibba viewpoint', 'On a clear day, see the Himalayan ranges up close.'],
        ['Landour walks', 'Quiet lanes, old churches and the famous bakery.']
      ],
      bestTime: 'March to June, September to November', gettingThere: 'Jolly Grant Airport, Dehradun'
    },
    {
      id: 'shimla', name: 'Shimla', state: 'Himachal Pradesh', region: 'north', lat: 31.10, lon: 77.17,
      types: ['leisure'], image: img('shimla'),
      tagline: 'Colonial charm, cedar forests and toy-train rides.',
      story: 'The old summer capital still feels like an escape. Timbered buildings line the Ridge, cedar forests climb the slopes, and nearby Mashobra offers orchard-quiet stays away from the town bustle.',
      highlights: [
        ['The Ridge and Mall Road', 'Shimla\'s heart, with Christ Church and mountain views.'],
        ['Kalka-Shimla toy train', 'A UNESCO-listed railway through tunnels and bridges.'],
        ['Jakhu Temple', 'Hilltop temple and the highest point in Shimla.'],
        ['Mashobra orchards', 'Apple country and forest walks just out of town.']
      ],
      bestTime: 'March to June, December for snow', gettingThere: 'Shimla Airport or Chandigarh International Airport'
    },
    {
      id: 'amritsar', name: 'Amritsar', state: 'Punjab', region: 'north', lat: 31.63, lon: 74.87,
      types: ['spiritual', 'historical', 'business'], image: img('amritsar'),
      tagline: 'The Golden Temple\'s glow and the warmth of Punjab.',
      story: 'Amritsar moves to the rhythm of the Golden Temple, where prayers and the community kitchen run day and night. Beyond the temple, there is history at Jallianwala Bagh, ceremony at the Wagah border and some of the best food in India.',
      highlights: [
        ['Golden Temple at dawn', 'Hear the kirtan and share a meal at the langar.'],
        ['Wagah border ceremony', 'The famous beating-retreat ceremony at sunset.'],
        ['Jallianwala Bagh', 'A moving memorial in the heart of the old city.'],
        ['Amritsari food trail', 'Kulchas, lassi and fish in the old bazaars.']
      ],
      bestTime: 'October to March', gettingThere: 'Sri Guru Ram Dass Jee International Airport'
    },
    {
      id: 'varanasi', name: 'Varanasi', state: 'Uttar Pradesh', region: 'north', lat: 25.32, lon: 82.97,
      types: ['spiritual', 'historical'], image: img('varanasi'),
      tagline: 'The eternal city on the Ganga, where evenings end in aarti.',
      story: 'One of the oldest living cities in the world, Varanasi is lived on its ghats. Boats drift at dawn, lamps float at dusk, and narrow lanes lead to temples, silk weavers and sweet shops. Our new hotel here is opening soon.',
      highlights: [
        ['Ganga aarti', 'The evening ceremony at Dashashwamedh Ghat.'],
        ['Sunrise boat ride', 'Watch the ghats wake up from the river.'],
        ['Kashi Vishwanath', 'One of the holiest temples dedicated to Shiva.'],
        ['Sarnath', 'Where the Buddha gave his first sermon.']
      ],
      bestTime: 'October to March', gettingThere: 'Lal Bahadur Shastri International Airport'
    },
    {
      id: 'rishikesh', name: 'Rishikesh', state: 'Uttarakhand', region: 'north', lat: 30.09, lon: 78.27,
      types: ['spiritual', 'leisure'], image: img('rishikesh'),
      tagline: 'The yoga capital of the world, at the foot of the Himalaya.',
      story: 'Where the Ganga leaves the mountains, Rishikesh draws seekers and adventurers alike. Mornings are for yoga and meditation, afternoons for white-water rafting, and evenings for the aarti at Triveni Ghat.',
      highlights: [
        ['Triveni Ghat aarti', 'Lamps, chants and the river at dusk.'],
        ['Ram and Laxman Jhula', 'The iconic suspension bridges over the Ganga.'],
        ['White-water rafting', 'Graded rapids for first-timers and thrill-seekers.'],
        ['Yoga and meditation', 'Drop-in classes at ashrams across town.']
      ],
      bestTime: 'September to November, February to May', gettingThere: 'Jolly Grant Airport, Dehradun'
    },
    {
      id: 'jim-corbett', name: 'Jim Corbett', state: 'Uttarakhand', region: 'north', lat: 29.53, lon: 78.77,
      types: ['wildlife', 'leisure'], image: img('corbett'),
      tagline: 'India\'s oldest national park and home of the Bengal tiger.',
      story: 'Grasslands, sal forests and the Ramganga river make Corbett one of the best places in India to see tigers, elephants and hundreds of bird species. Our upcoming resort here puts you close to the safari gates.',
      highlights: [
        ['Jeep safari', 'Explore the Bijrani and Jhirna zones with a naturalist.'],
        ['Corbett Falls', 'A forest waterfall a short drive from Ramnagar.'],
        ['Birding by the Kosi', 'Over 600 recorded species across the reserve.'],
        ['Corbett Museum', 'The story of the hunter-turned-conservationist.']
      ],
      bestTime: 'November to June', gettingThere: 'Ramnagar Railway Station; Pantnagar Airport'
    },
    {
      id: 'bangalore', name: 'Bangalore', state: 'Karnataka', region: 'south', lat: 12.97, lon: 77.59,
      types: ['business', 'leisure', 'wedding'], image: img('bengaluru'),
      tagline: 'The Garden City and tech capital, and our home since 2001.',
      story: 'This is where our story began. Bengaluru blends leafy boulevards with India\'s busiest tech corridors, craft breweries and a food scene that runs late. Stay beside the golf course, steps from MG Road, or out by the airport.',
      highlights: [
        ['Cubbon Park', 'Early-morning walks under the rain trees.'],
        ['Lalbagh Botanical Garden', 'The glass house and centuries-old trees.'],
        ['MG Road and Brigade Road', 'Shopping, dining and nightlife in the CBD.'],
        ['Craft breweries', 'The city that started India\'s microbrewery wave.']
      ],
      bestTime: 'All year', gettingThere: 'Kempegowda International Airport'
    },
    {
      id: 'goa', name: 'Goa', state: 'Goa', region: 'south', lat: 15.30, lon: 74.12,
      types: ['leisure', 'wedding'], image: img('goa'),
      tagline: 'Sun, sand and susegad, from Candolim\'s buzz to Utorda\'s quiet shores.',
      story: 'Goa is two holidays in one. The north hums with beach shacks and nightlife, while the south is all palm-lined sands and slow sunsets. Our resorts cover both, with spas, pools and lawns that make for unforgettable beach weddings.',
      highlights: [
        ['South Goa beaches', 'Utorda, Majorda and Colva for quiet sands.'],
        ['Old Goa churches', 'UNESCO-listed baroque churches and convents.'],
        ['Fontainhas', 'Panaji\'s Latin quarter of painted houses.'],
        ['Seafood at sunset', 'Beach shacks serving the catch of the day.']
      ],
      bestTime: 'November to February', gettingThere: 'Goa International Airport (Dabolim) or Mopa Airport'
    },
    {
      id: 'mysore', name: 'Mysore', state: 'Karnataka', region: 'south', lat: 12.30, lon: 76.64,
      types: ['historical', 'leisure', 'wedding'], image: img('mysore'),
      tagline: 'Palaces, sandalwood and the grandeur of Dasara.',
      story: 'The former royal capital of the Wodeyars is all about grandeur. The palace lights up on Sundays and during Dasara, the markets smell of jasmine and sandalwood, and the Brindavan Gardens dance to music after dark.',
      highlights: [
        ['Mysore Palace', 'Illuminated by nearly 100,000 bulbs on Sundays and festivals.'],
        ['Brindavan Gardens', 'Terraced gardens and the musical fountain.'],
        ['Chamundi Hill', 'Temple, giant Nandi and views over the city.'],
        ['Devaraja Market', 'Flowers, spices and incense in a heritage market.']
      ],
      bestTime: 'October to March', gettingThere: 'Mysuru Junction; Kempegowda Airport, Bengaluru'
    },
    {
      id: 'hampi', name: 'Hampi', state: 'Karnataka', region: 'south', lat: 15.33, lon: 76.46,
      types: ['historical', 'leisure'], image: img('hampi'),
      tagline: 'A boulder-strewn kingdom of temples, ruins and river light.',
      story: 'The capital of the Vijayanagara empire is now a UNESCO World Heritage Site scattered across a surreal landscape of granite boulders. Explore temples by bicycle, cross the Tungabhadra by coracle and watch the sun set from Hemakuta Hill.',
      highlights: [
        ['Virupaksha Temple', 'A living temple at the heart of the bazaar.'],
        ['Vittala Temple', 'Home of the iconic stone chariot.'],
        ['Hemakuta Hill sunset', 'Golden light across the boulder fields.'],
        ['Coracle ride', 'Float the Tungabhadra in a round basket boat.']
      ],
      bestTime: 'October to February', gettingThere: 'Hosapete Junction'
    },
    {
      id: 'coorg', name: 'Coorg', state: 'Karnataka', region: 'south', lat: 12.42, lon: 75.74,
      types: ['leisure'], image: img('coorg'),
      tagline: 'Misty coffee estates and waterfalls in the Western Ghats.',
      story: 'Kodagu, better known as Coorg, is coffee country. Plantation trails wind through the mist, waterfalls tumble through the forest, and Kodava cuisine is reason enough to visit. Our resort in Kushalnagar is opening soon.',
      highlights: [
        ['Coffee estate walks', 'From bean to cup on a working plantation.'],
        ['Abbey Falls', 'A forest waterfall near Madikeri.'],
        ['Dubare elephant camp', 'Watch elephants bathe in the Kaveri.'],
        ['Namdroling Monastery', 'The Golden Temple of Bylakuppe near Kushalnagar.']
      ],
      bestTime: 'October to May', gettingThere: 'Mysuru or Mangaluru'
    },
    {
      id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', region: 'south', lat: 17.39, lon: 78.49,
      types: ['business', 'historical'], image: img('hyderabad'),
      tagline: 'Pearls, biryani and the minarets of the Nizams.',
      story: 'Hyderabad pairs Nizami heritage with a booming tech scene. Stay in HITEC City or Gachibowli for business, then head to the old city for the Charminar, Golconda Fort and the biryani the city is famous for.',
      highlights: [
        ['Charminar and Laad Bazaar', 'Bangles, pearls and Irani chai.'],
        ['Golconda Fort', 'Acoustics, history and a sound-and-light show.'],
        ['HITEC City', 'The city\'s technology and business district.'],
        ['Biryani trail', 'The dish Hyderabad is known for around the world.']
      ],
      bestTime: 'October to February', gettingThere: 'Rajiv Gandhi International Airport'
    },
    {
      id: 'kolkata', name: 'Kolkata', state: 'West Bengal', region: 'east', lat: 22.57, lon: 88.36,
      types: ['business', 'historical'], image: img('kolkata'),
      tagline: 'The City of Joy, of trams, poetry and sweets.',
      story: 'Kolkata is intellectual, artistic and endlessly generous. Colonial avenues, the Howrah Bridge, College Street bookstalls and sweet shops on every corner make it a city to walk, talk and eat your way through.',
      highlights: [
        ['Victoria Memorial', 'Marble monument and museum set in gardens.'],
        ['Howrah Bridge at dawn', 'With the Mallick Ghat flower market below.'],
        ['College Street', 'Books, cafes and the Indian Coffee House.'],
        ['Sweets trail', 'Rosogolla, mishti doi and sandesh.']
      ],
      bestTime: 'October to March', gettingThere: 'Netaji Subhas Chandra Bose International Airport'
    },
    {
      id: 'puri', name: 'Puri', state: 'Odisha', region: 'east', lat: 19.81, lon: 85.83,
      types: ['spiritual', 'leisure'], image: img('puri'),
      tagline: 'Jagannath\'s sacred city on the Bay of Bengal.',
      story: 'Puri is one of the four great pilgrimage seats of India and home to the Jagannath Temple and its famous Rath Yatra. It is also a beach town, with the Sun Temple at Konark and Chilika Lake within easy reach.',
      highlights: [
        ['Jagannath Temple', 'The heart of the Rath Yatra festival.'],
        ['Puri beach', 'Long sands and sand-art along the shore.'],
        ['Konark Sun Temple', 'A UNESCO-listed chariot temple to the sun.'],
        ['Chilika Lake', 'Asia\'s largest brackish lagoon and its dolphins.']
      ],
      bestTime: 'October to March', gettingThere: 'Biju Patnaik International Airport, Bhubaneswar'
    },
    {
      id: 'gangtok', name: 'Gangtok', state: 'Sikkim', region: 'east', lat: 27.33, lon: 88.61,
      types: ['leisure'], image: img('gangtok'),
      tagline: 'Prayer flags, monasteries and views of Kanchenjunga.',
      story: 'Sikkim\'s capital sits on a ridge facing the third-highest mountain in the world. It is clean, calm and full of momos, with monasteries and high-altitude lakes a day trip away.',
      highlights: [
        ['MG Marg', 'A pedestrian promenade for cafes and shopping.'],
        ['Rumtek Monastery', 'One of the largest monasteries in Sikkim.'],
        ['Tsomgo Lake', 'A glacial lake at 12,000 feet.'],
        ['Kanchenjunga views', 'Sunrise from Tashi viewpoint.']
      ],
      bestTime: 'March to May, October to December', gettingThere: 'Pakyong Airport or Bagdogra Airport'
    },
    {
      id: 'mumbai', name: 'Mumbai', state: 'Maharashtra', region: 'west', lat: 19.08, lon: 72.88,
      types: ['business', 'leisure'], image: img('mumbai'),
      tagline: 'The maximum city, and now the home of Iconiqa.',
      story: 'Mumbai never slows down, and that is its charm. From the Gateway of India to Juhu Beach, from Kala Ghoda galleries to street-side vada pav, it is a city of energy. Our flagship lifestyle hotel, Iconiqa, sits two minutes from the T2 terminal.',
      highlights: [
        ['Gateway of India and Colaba', 'Heritage, cafes and the harbour.'],
        ['Marine Drive', 'The Queen\'s Necklace at night.'],
        ['Juhu Beach', 'Sunsets and street food by the sea.'],
        ['Kala Ghoda', 'Galleries, museums and design stores.']
      ],
      bestTime: 'November to February', gettingThere: 'Chhatrapati Shivaji Maharaj International Airport'
    },
    {
      id: 'pune', name: 'Pune', state: 'Maharashtra', region: 'west', lat: 18.52, lon: 73.86,
      types: ['business', 'leisure'], image: img('pune'),
      tagline: 'Peshwa heritage, buzzing cafes and the Sahyadris on the doorstep.',
      story: 'Pune balances history and youth. The Peshwa-era Shaniwar Wada sits a short drive from the cafes of Koregaon Park, and weekends bring easy escapes to Lonavala, Mahabaleshwar and the forts of the Sahyadri hills.',
      highlights: [
        ['Shaniwar Wada', 'The fortified seat of the Peshwas.'],
        ['Aga Khan Palace', 'A landmark of India\'s freedom struggle.'],
        ['Koregaon Park', 'Leafy lanes of cafes and restaurants.'],
        ['Sinhagad Fort', 'A popular sunrise trek with valley views.']
      ],
      bestTime: 'October to February', gettingThere: 'Pune International Airport'
    },
    {
      id: 'gir', name: 'Gir', state: 'Gujarat', region: 'west', lat: 21.12, lon: 70.82,
      types: ['wildlife'], image: img('gir'),
      tagline: 'The last wild home of the Asiatic lion.',
      story: 'Gir National Park is the only place on earth to see Asiatic lions in the wild. Dry deciduous forest, leopards, deer and marsh crocodiles complete the picture. Two Regenta resorts are opening soon near Sasan Gir.',
      highlights: [
        ['Lion safari', 'Jeep safaris into the heart of Gir.'],
        ['Devalia safari park', 'A fenced interpretation zone for sure sightings.'],
        ['Kamleshwar Dam', 'Crocodiles and birds on the park\'s lake.'],
        ['Somnath day trip', 'The famous shore temple is about an hour away.']
      ],
      bestTime: 'December to March', gettingThere: 'Rajkot or Diu Airport; Junagadh station'
    },
    {
      id: 'vadodara', name: 'Vadodara', state: 'Gujarat', region: 'west', lat: 22.31, lon: 73.18,
      types: ['business', 'wedding', 'historical'], image: img('vadodara'),
      tagline: 'A royal city of palaces, and the gateway to the Statue of Unity.',
      story: 'The former Gaekwad capital is graceful and green. Laxmi Vilas Palace and the UNESCO site of Champaner-Pavagadh are close at hand, and the Statue of Unity at Ekta Nagar is an easy day trip.',
      highlights: [
        ['Laxmi Vilas Palace', 'One of the largest private residences ever built.'],
        ['Champaner-Pavagadh', 'A UNESCO-listed archaeological park.'],
        ['Sayaji Baug', 'A vast garden with museums and a zoo.'],
        ['Statue of Unity', 'The world\'s tallest statue at Ekta Nagar.']
      ],
      bestTime: 'October to March', gettingThere: 'Vadodara Airport'
    },
    {
      id: 'dwarka', name: 'Dwarka', state: 'Gujarat', region: 'west', lat: 22.24, lon: 68.97,
      types: ['spiritual'], image: img('dwarka'),
      tagline: 'Krishna\'s ancient kingdom on the Arabian Sea.',
      story: 'Dwarka is one of the Char Dham, the four sacred abodes of Hindu pilgrimage. The Dwarkadhish Temple flies its flag above the sea, and boats cross to Bet Dwarka for more temples and quiet shores.',
      highlights: [
        ['Dwarkadhish Temple', 'The five-storey temple rising from the shore.'],
        ['Bet Dwarka', 'An island of temples reached by boat.'],
        ['Nageshwar Jyotirlinga', 'One of the twelve jyotirlingas of Shiva.'],
        ['Shivrajpur Beach', 'A Blue Flag certified beach nearby.']
      ],
      bestTime: 'October to March', gettingThere: 'Jamnagar Airport; Dwarka Railway Station'
    },
    {
      id: 'nepal', name: 'Nepal', state: 'Chitwan & Kathmandu', region: 'international', lat: 27.53, lon: 84.35,
      types: ['wildlife', 'leisure'], image: img('nepal'),
      tagline: 'Himalayan peaks, jungle safaris and ancient Kathmandu.',
      story: 'Our Nepal stays pair two sides of the country: the temples and squares of Kathmandu, and the grasslands of Chitwan National Park, home to one-horned rhinos and Bengal tigers.',
      highlights: [
        ['Chitwan safari', 'Rhinos, elephants and birdlife by jeep and canoe.'],
        ['Kathmandu Durbar Square', 'Palaces and temples of the old kingdom.'],
        ['Pokhara lakes', 'Phewa Lake with the Annapurnas behind.'],
        ['Mountain flight', 'Sunrise over Everest from the air.']
      ],
      bestTime: 'October to April', gettingThere: 'Tribhuvan International Airport, Kathmandu'
    },
    {
      id: 'sri-lanka', name: 'Sri Lanka', state: 'Negombo', region: 'international', lat: 7.21, lon: 79.84,
      types: ['leisure', 'wedding'], image: img('srilanka'),
      tagline: 'Lagoons, beaches and tea country, a short hop from India.',
      story: 'Negombo sits minutes from Colombo\'s international airport, between a calm lagoon and the Indian Ocean. It makes an easy base for beach weddings, Colombo city breaks and trips inland to Sigiriya and tea country.',
      highlights: [
        ['Negombo lagoon', 'Fishing boats and mangroves at sunrise.'],
        ['Colombo city', 'Colonial Galle Face and a lively food scene.'],
        ['Sigiriya', 'The lion rock fortress rising from the jungle.'],
        ['Tea country', 'Train rides through the hills of Nuwara Eliya.']
      ],
      bestTime: 'December to April on the west coast', gettingThere: 'Bandaranaike International Airport'
    }
  ];

  const brands = [
    { id: 'royal-orchid', name: 'Royal Orchid', sub: 'Hotels & Resorts',
      image: 'assets/img/hotels/hotel-royal-orchid-bangalore/00-primary-sm.webp',
      imageAlt: 'Hotel Royal Orchid Bengaluru flagship hotel illuminated at twilight',
      desc: 'Our flagship brand. Full-service hotels and resorts with signature dining, spas and grand venues for celebrations.' },
    { id: 'regenta', name: 'Regenta', sub: 'Central · Inn · Place · Z · Resorts',
      image: 'assets/img/hotels/regenta-central-imperial-candolim/00-primary-sm.webp',
      imageAlt: 'Regenta Central Imperial resort in Candolim, Goa at dusk',
      desc: 'A versatile family: Central for city hubs, Inn for smart value, Place for easy comfort, Z for the young at heart, and Resorts for escapes.' },
    { id: 'iconiqa', name: 'Iconiqa', sub: 'Lifestyle Hotels',
      image: 'assets/img/hotels/laxminarayan-palace-resort-vadodara/02-gallery-sm.webp',
      imageAlt: 'Laxminarayan Palace Resort from the Iconiqa Collection in Vadodara',
      desc: 'Bold design, vibrant social spaces and thoughtfully curated experiences for today\'s discerning traveller.' },
    { id: 'crestoria', name: 'Crestoria', sub: 'Opening soon',
      image: 'assets/img/hotels/royal-orchid-beach-resort-spa-goa/01-gallery-sm.webp',
      imageAlt: 'Coastal Goa resort lawns previewing our upcoming Crestoria collection',
      desc: 'A new chapter in the family, with its first addresses being readied in Goa and Bhopal.' }
  ];

  const offers = [
    { id: 'secret-sale', cat: 'member', title: 'Secret Sale', value: '25%', unit: 'off', tag: 'Members only', dark: true,
      desc: 'Shhh. Something special for Regenta Rewards members: 25% off your next break.',
      terms: 'Subject to seasonal availability for Regenta Rewards members.', cta: 'member' },
    { id: 'book-direct', cat: 'stay', title: 'Book Direct', value: '15%', unit: 'instant', tag: 'Instant discount',
      desc: 'Enjoy discounts of up to 15% on room bookings when you book with us directly.',
      terms: 'On eligible room rates at participating hotels.', cta: 'book' },
    { id: 'big-saving', cat: 'stay', title: 'Big Saving Deal', value: '15%+', unit: 'off', tag: 'Best value',
      desc: 'Discounts starting from 15% on room bookings across dozens of destinations.',
      terms: 'Subject to availability and blackout dates.', cta: 'book' },
    { id: 'member-rate', cat: 'member', title: 'Member Rates', value: '25%', unit: 'up to', tag: 'Free to join',
      desc: 'Save up to 25% instantly on your bookings and earn reward points with every stay.',
      terms: 'Join free online in under a minute.', cta: 'member' },
    { id: 'wedding-privileges', cat: 'celebrate', title: 'Wedding Privileges', value: 'Free', unit: 'bridal suite', tag: 'Weddings',
      desc: 'A complimentary bridal suite and honeymoon package when you celebrate with us.',
      terms: 'On qualifying wedding bookings.', cta: 'wedding' }
  ];

  const categoryCities = {
    business: ['Ahmedabad', 'Bangalore', 'Bharuch', 'Chandigarh', 'Chennai', 'Dahej', 'Dehradun', 'Jaipur', 'Kolkata', 'Kanpur', 'Ludhiana', 'Mysore', 'Noida', 'Nashik', 'Nagpur', 'Pune', 'Shimoga', 'Vadodara', 'Vapi'],
    leisure: ['Bangalore', 'Belagavi', 'Bharatpur', 'Bhuj', 'Goa', 'Hampi', 'Haridwar', 'Jaipur', 'Lonavala', 'Mahabaleshwar', 'Mussoorie', 'Manali', 'Mysore', 'Nashik', 'Ranthambore', 'Rishikesh', 'Shimla', 'Srinagar', 'Sri Lanka', 'Udaipur'],
    wedding: ['Bangalore', 'Bharatpur', 'Bhuj', 'Dehradun', 'Goa', 'Jaipur', 'Mussoorie', 'Mahabaleshwar', 'Nagpur', 'Ranthambore', 'Sri Lanka'],
    wildlife: ['Dehradun', 'Kabini', 'Ranthambore', 'Sri Lanka'],
    spiritual: ['Amritsar', 'Dehradun', 'Dwarka', 'Haridwar', 'Somnath', 'Varanasi'],
    historical: ['Hampi', 'Mysore', 'Jaipur']
  };

  // slug: [display name, region, state]. Slugs match the live URLs, e.g. /amritsar-hotels.
  const CITY_META = {
    ahmedabad: ['Ahmedabad', 'west', 'Gujarat'],
    ajmer: ['Ajmer', 'north', 'Rajasthan'],
    ambala: ['Ambala', 'north', 'Haryana'],
    amritsar: ['Amritsar', 'north', 'Punjab'],
    baddi: ['Baddi', 'north', 'Himachal Pradesh'],
    bangalore: ['Bangalore', 'south', 'Karnataka'],
    belagavi: ['Belagavi', 'south', 'Karnataka'],
    bhadohi: ['Bhadohi', 'east', 'Uttar Pradesh'],
    bharuch: ['Bharuch', 'west', 'Gujarat'],
    bhopal: ['Bhopal', 'west', 'Madhya Pradesh'],
    bhuj: ['Bhuj', 'west', 'Gujarat'],
    chandigarh: ['Chandigarh', 'north', 'Chandigarh'],
    chennai: ['Chennai', 'south', 'Tamil Nadu'],
    dahej: ['Dahej', 'west', 'Gujarat'],
    dalhousie: ['Dalhousie', 'north', 'Himachal Pradesh'],
    dapoli: ['Dapoli', 'west', 'Maharashtra'],
    dehradun: ['Dehradun', 'north', 'Uttarakhand'],
    dharamshala: ['Dharamshala', 'north', 'Himachal Pradesh'],
    dwarka: ['Dwarka', 'west', 'Gujarat'],
    'ekta-nagar': ['Ekta Nagar', 'west', 'Gujarat'],
    gangtok: ['Gangtok', 'east', 'Sikkim'],
    goa: ['Goa', 'south', 'Goa'],
    'greater-noida': ['Greater Noida', 'north', 'Uttar Pradesh'],
    gurugram: ['Gurugram', 'north', 'Haryana'],
    gwalior: ['Gwalior', 'north', 'Madhya Pradesh'],
    hampi: ['Hampi', 'south', 'Karnataka'],
    haridwar: ['Haridwar', 'north', 'Uttarakhand'],
    hubballi: ['Hubballi', 'south', 'Karnataka'],
    hyderabad: ['Hyderabad', 'south', 'Telangana'],
    igatpuri: ['Igatpuri', 'west', 'Maharashtra'],
    jaipur: ['Jaipur', 'north', 'Rajasthan'],
    jamnagar: ['Jamnagar', 'west', 'Gujarat'],
    jhansi: ['Jhansi', 'north', 'Uttar Pradesh'],
    'kabini-wildlife': ['Kabini Wildlife', 'south', 'Karnataka'],
    kanpur: ['Kanpur', 'north', 'Uttar Pradesh'],
    kasauli: ['Kasauli', 'north', 'Himachal Pradesh'],
    kedarnath: ['Kedarnath', 'north', 'Uttarakhand'],
    khatu: ['Khatu', 'north', 'Rajasthan'],
    kolhapur: ['Kolhapur', 'west', 'Maharashtra'],
    kolkata: ['Kolkata', 'east', 'West Bengal'],
    kota: ['Kota', 'north', 'Rajasthan'],
    lonavala: ['Lonavala', 'west', 'Maharashtra'],
    lucknow: ['Lucknow', 'north', 'Uttar Pradesh'],
    ludhiana: ['Ludhiana', 'north', 'Punjab'],
    mahabaleshwar: ['Mahabaleshwar', 'west', 'Maharashtra'],
    manali: ['Manali', 'north', 'Himachal Pradesh'],
    'mcleod-ganj': ['McLeod Ganj', 'north', 'Himachal Pradesh'],
    mohali: ['Mohali', 'north', 'Punjab'],
    morbi: ['Morbi', 'west', 'Gujarat'],
    mumbai: ['Mumbai', 'west', 'Maharashtra'],
    mysore: ['Mysore', 'south', 'Karnataka'],
    nagpur: ['Nagpur', 'west', 'Maharashtra'],
    nashik: ['Nashik', 'west', 'Maharashtra'],
    nellore: ['Nellore', 'south', 'Andhra Pradesh'],
    nepal: ['Nepal', 'international', 'Nepal'],
    noida: ['Noida', 'north', 'Uttar Pradesh'],
    panchkula: ['Panchkula', 'north', 'Haryana'],
    phagwara: ['Phagwara', 'north', 'Punjab'],
    pune: ['Pune', 'west', 'Maharashtra'],
    puri: ['Puri', 'east', 'Odisha'],
    raipur: ['Raipur', 'east', 'Chhattisgarh'],
    ranthambore: ['Ranthambore', 'north', 'Rajasthan'],
    rishikesh: ['Rishikesh', 'north', 'Uttarakhand'],
    sakleshpur: ['Sakleshpur', 'south', 'Karnataka'],
    sambalpur: ['Sambalpur', 'east', 'Odisha'],
    shimla: ['Shimla', 'north', 'Himachal Pradesh'],
    shimoga: ['Shimoga', 'south', 'Karnataka'],
    solapur: ['Solapur', 'west', 'Maharashtra'],
    somnath: ['Somnath', 'west', 'Gujarat'],
    'sri-lanka': ['Sri Lanka', 'international', 'Sri Lanka'],
    srinagar: ['Srinagar', 'north', 'Jammu & Kashmir'],
    surat: ['Surat', 'west', 'Gujarat'],
    tirupati: ['Tirupati', 'south', 'Andhra Pradesh'],
    udaipur: ['Udaipur', 'north', 'Rajasthan'],
    vadodara: ['Vadodara', 'west', 'Gujarat'],
    vapi: ['Vapi', 'west', 'Gujarat'],
    vijayawada: ['Vijayawada', 'south', 'Andhra Pradesh'],
    mussoorie: ['Mussoorie', 'north', 'Uttarakhand'],
    varanasi: ['Varanasi', 'north', 'Uttar Pradesh'],
    'jim-corbett': ['Jim Corbett', 'north', 'Uttarakhand'],
    coorg: ['Coorg', 'south', 'Karnataka'],
    gir: ['Gir', 'west', 'Gujarat']
  };

  // Curated details layered on top of the live hotel records (keyed by live hotel id).
  const HOTEL_OVERRIDES = {
    'royal-orchid-beach-resort-spa-goa': { featured: true, types: ['leisure', 'wedding'] },
    'hotel-royal-orchid-bangalore': { featured: true, types: ['business', 'wedding', 'leisure'] },
    'royal-orchid-resort-convention-centre-bangalore': { types: ['business', 'wedding', 'leisure'] },
    'royal-orchid-central-bangalore': {
      dining: [['PINXX', 'A lively all-day coffee shop.'], ['Ging', 'Award-winning Chinese restaurant with a gin bar overlooking Ulsoor Lake.'], ['The Cafe', 'Open-air lobby cafe and co-working spot with organic bites.']]
    },
    'hotel-royal-orchid-jaipur': { featured: true, types: ['business', 'wedding', 'leisure'] },
    'regenta-inn-jaipur': { dining: [['Vintage Journey', 'All-day multi-cuisine restaurant serving local and international dishes.']] },
    'royal-orchid-brindavan-garden-palace-spa-mysore': { featured: true, kind: 'heritage', types: ['historical', 'wedding', 'leisure'] },
    'royal-orchid-metropole-mysuru': { kind: 'heritage', types: ['historical', 'business'] },
    'royal-orchid-central-kireeti-hampi': { types: ['historical', 'leisure', 'wedding'] },
    'regenta-arie-lagoon-negombo-sri-lanka': { featured: true, kind: 'resort', types: ['leisure', 'wedding'] },
    'regenta-resort-spa-by-riverside-chitwan-nepal': { types: ['wildlife', 'leisure'] },
    'regenta-jungle-resort-kabini-springs': { types: ['wildlife', 'leisure'] },
    'regenta-resort-vanya-mahal-ranthambore': { types: ['wildlife', 'wedding'] },
    'regenta-the-world-surat': { types: ['business', 'wedding'] },
    'regenta-dehradun-by-royal-orchid-hotels-ltd': { types: ['business', 'wedding'] },
    'regenta-mpg-club-mahabaleshwar': { types: ['leisure', 'wedding'] },
    'regenta-sgs-greenotel-lonavala': { types: ['leisure', 'wedding'] },
    'regenta-hubballi': { status: 'new' },
    'regenta-place-kota': { status: 'new' },
    'regenta-place-golden-castle-baddi': { status: 'new' },
    'regenta-bhadohi': { status: 'new' },
    'z-by-regenta-vijayawada': { status: 'new' },
    'regenta-magnus-pune': { status: 'new' },
    'laxminarayan-palace-resort-vadodara': { status: 'new', kind: 'resort', types: ['leisure', 'wedding'] }
  };

  // Hotels that are not listed on the live city pages yet (flagged for original photography).
  const EXTRA_HOTELS = [
    { id: 'iconiqa-mumbai', name: 'ICONIQA Mumbai', brand: 'iconiqa', citySlug: 'mumbai', kind: 'lifestyle', status: 'new', featured: true,
      types: ['business', 'leisure'], image: '',
      summary: 'Our upscale lifestyle hotel with 292 keys, two minutes from Mumbai\'s T2 international terminal.',
      address: 'Near T2 International Airport, Mumbai',
      distances: [['Chhatrapati Shivaji Maharaj International Airport, T2', '2 min', 'airport']],
      amenities: ['pool', 'gym', 'bar', 'dining', 'business', 'wifi'] },
    { id: 'crestoria-goa', name: 'Crestoria, Goa', brand: 'crestoria', citySlug: 'goa', kind: 'resort', status: 'upcoming',
      types: ['leisure'], image: '', summary: 'The first Crestoria address, opening soon in Goa.' },
    { id: 'regenta-baga-resort-goa', name: 'Regenta Baga Resort, Goa', brand: 'regenta', citySlug: 'goa', kind: 'resort', status: 'upcoming',
      types: ['leisure'], image: '', summary: 'A new resort opening soon near Baga Beach.' },
    { id: 'regenta-place-sitara-udaipur', name: 'Regenta Place, Sitara, Udaipur', brand: 'regenta', citySlug: 'udaipur', kind: 'city', status: 'upcoming',
      types: ['leisure'], image: '', summary: 'A new Regenta Place opening soon in the city of lakes.' },
    { id: 'regenta-mussoorie', name: 'Regenta, Mussoorie', brand: 'regenta', citySlug: 'mussoorie', kind: 'resort', status: 'upcoming',
      types: ['leisure'], image: '', summary: 'A new Regenta resort opening soon in the Queen of the Hills.' },
    { id: 'regenta-place-mall-road-mussoorie', name: 'Regenta Place, Mall Road, Mussoorie', brand: 'regenta', citySlug: 'mussoorie', kind: 'city', status: 'upcoming',
      types: ['leisure'], image: '', summary: 'Opening soon on Mussoorie\'s Mall Road.' },
    { id: 'regenta-varanasi', name: 'Regenta, Varanasi', brand: 'regenta', citySlug: 'varanasi', kind: 'city', status: 'upcoming',
      types: ['spiritual'], image: '', summary: 'Opening soon in the eternal city on the Ganga.' },
    { id: 'regenta-place-jim-corbett', name: 'Regenta Place, Jim Corbett', brand: 'regenta', citySlug: 'jim-corbett', kind: 'resort', status: 'upcoming',
      types: ['wildlife'], image: '', summary: 'A jungle resort opening soon near the gates of Corbett National Park.' },
    { id: 'regenta-resort-kushal-nagar-coorg', name: 'Regenta Resort, Kushal Nagar, Coorg', brand: 'regenta', citySlug: 'coorg', kind: 'resort', status: 'upcoming',
      types: ['leisure'], image: '', summary: 'A coffee-country resort opening soon in Kushalnagar.' },
    { id: 'regenta-resort-gir', name: 'Regenta Resort, Gir', brand: 'regenta', citySlug: 'gir', kind: 'resort', status: 'upcoming',
      types: ['wildlife'], image: '', summary: 'A wildlife resort opening soon near Gir National Park.' },
    { id: 'regenta-forest-resort-sasan-gir', name: 'Regenta Forest Resort, Sasan Gir', brand: 'regenta', citySlug: 'gir', kind: 'resort', status: 'upcoming',
      types: ['wildlife'], image: '', summary: 'A forest resort opening soon at the edge of Gir.' },
    { id: 'crestoria-bhopal', name: 'Crestoria, Bhopal', brand: 'crestoria', citySlug: 'bhopal', kind: 'city', status: 'upcoming',
      types: ['business'], image: '', summary: 'Crestoria\'s city address, opening soon in Bhopal.' }
  ];

  const AMENITY_KEYS = { WiFi: 'wifi', Restaurants: 'dining', 'Fitness Center': 'gym', Transportation: 'transport', Spa: 'spa' };
  const SPIRITUAL_CITIES = ['tirupati', 'kedarnath', 'khatu', 'puri', 'rishikesh', 'haridwar', 'somnath', 'dwarka', 'amritsar', 'varanasi'];

  const destById = Object.fromEntries(destinations.map((d) => [d.id, d]));
  const listHas = (list, cityName) => list.some((c) => cityName.toLowerCase().startsWith(c.toLowerCase()));

  function kindOf(name) {
    if (/palace|metropole/i.test(name)) return 'heritage';
    if (/resort|village|club|greenotel|jungle|waterfront|exotica|valley|beach house|baywatch|velmore/i.test(name)) return 'resort';
    if (/\binn\b|\bz\b|z by regenta/i.test(name)) return 'inn';
    return 'city';
  }

  function brandOf(name) {
    if (/^(hotel )?royal orchid/i.test(name)) return 'royal-orchid';
    if (/iconiqa/i.test(name)) return 'iconiqa';
    if (/crestoria/i.test(name)) return 'crestoria';
    return 'regenta';
  }

  function typesFor(citySlug, cityName, kind) {
    const t = new Set();
    const story = destById[citySlug];
    if (kind === 'city' || kind === 'inn' || listHas(categoryCities.business, cityName)) t.add('business');
    if (kind === 'resort' || kind === 'heritage' || listHas(categoryCities.leisure, cityName)) t.add('leisure');
    if ((kind === 'resort' || kind === 'heritage') && listHas(categoryCities.wedding, cityName)) t.add('wedding');
    if (listHas(categoryCities.wildlife, cityName) && kind === 'resort') t.add('wildlife');
    if (SPIRITUAL_CITIES.includes(citySlug) || listHas(categoryCities.spiritual, cityName)) t.add('spiritual');
    if (listHas(categoryCities.historical, cityName) || (story && story.types.includes('historical') && kind === 'heritage')) t.add('historical');
    return [...t];
  }

  const tidy = (s) => (s && !/[.!?]$/.test(s) ? `${s.replace(/[,;:\s]+$/, '')}…` : s);

  // Verified original photography processed from Hotel Images.zip (role, label, src, thumb, w, h)
  const VERIFIED_MEDIA = {"hotel-royal-orchid-bangalore":[["primary","Aerial twilight view","assets/img/hotels/hotel-royal-orchid-bangalore/00-primary.webp","assets/img/hotels/hotel-royal-orchid-bangalore/00-primary-sm.webp",1500,1080],["room","Presidential Suite","assets/img/hotels/hotel-royal-orchid-bangalore/01-room.webp","assets/img/hotels/hotel-royal-orchid-bangalore/01-room-sm.webp",1500,1000],["room","Executive Suite","assets/img/hotels/hotel-royal-orchid-bangalore/02-room.webp","assets/img/hotels/hotel-royal-orchid-bangalore/02-room-sm.webp",1500,1000],["room","Deluxe King Room","assets/img/hotels/hotel-royal-orchid-bangalore/03-room.webp","assets/img/hotels/hotel-royal-orchid-bangalore/03-room-sm.webp",1500,1045],["room","Premier Garden View Room","assets/img/hotels/hotel-royal-orchid-bangalore/04-room.webp","assets/img/hotels/hotel-royal-orchid-bangalore/04-room-sm.webp",1500,1001]],"hotel-royal-orchid-jaipur":[["primary","Plunge Pool Suite","assets/img/hotels/hotel-royal-orchid-jaipur/00-primary.webp","assets/img/hotels/hotel-royal-orchid-jaipur/00-primary-sm.webp",1168,876],["gallery","Rooftop Pool","assets/img/hotels/hotel-royal-orchid-jaipur/01-gallery.webp","assets/img/hotels/hotel-royal-orchid-jaipur/01-gallery-sm.webp",1141,717],["gallery","Hotel Facade","assets/img/hotels/hotel-royal-orchid-jaipur/02-gallery.webp","assets/img/hotels/hotel-royal-orchid-jaipur/02-gallery-sm.webp",876,1168]],"laxminarayan-palace-resort-vadodara":[["primary","Palace Facade & Pool","assets/img/hotels/laxminarayan-palace-resort-vadodara/00-primary.webp","assets/img/hotels/laxminarayan-palace-resort-vadodara/00-primary-sm.webp",1500,1125],["gallery","Aerial Palace View","assets/img/hotels/laxminarayan-palace-resort-vadodara/01-gallery.webp","assets/img/hotels/laxminarayan-palace-resort-vadodara/01-gallery-sm.webp",1500,1125],["gallery","Courtyard Swimming Pool","assets/img/hotels/laxminarayan-palace-resort-vadodara/02-gallery.webp","assets/img/hotels/laxminarayan-palace-resort-vadodara/02-gallery-sm.webp",1500,1125],["room","Deluxe King Room","assets/img/hotels/laxminarayan-palace-resort-vadodara/03-room.webp","assets/img/hotels/laxminarayan-palace-resort-vadodara/03-room-sm.webp",1500,1000],["room","Superior King Room","assets/img/hotels/laxminarayan-palace-resort-vadodara/04-room.webp","assets/img/hotels/laxminarayan-palace-resort-vadodara/04-room-sm.webp",1500,1000],["room","Royal Living Suite","assets/img/hotels/laxminarayan-palace-resort-vadodara/05-room.webp","assets/img/hotels/laxminarayan-palace-resort-vadodara/05-room-sm.webp",1500,1000],["room","Four-Poster Heritage Suite","assets/img/hotels/laxminarayan-palace-resort-vadodara/06-room.webp","assets/img/hotels/laxminarayan-palace-resort-vadodara/06-room-sm.webp",1500,1000]],"regenta-central-grand-exotica-pune":[["primary","Hotel Entrance","assets/img/hotels/regenta-central-grand-exotica-pune/00-primary.webp","assets/img/hotels/regenta-central-grand-exotica-pune/00-primary-sm.webp",1366,984]],"regenta-central-hotel-convention-centre-nagpur":[["primary","Hotel Exterior","assets/img/hotels/regenta-central-hotel-convention-centre-nagpur/00-primary.webp","assets/img/hotels/regenta-central-hotel-convention-centre-nagpur/00-primary-sm.webp",1024,720]],"regenta-central-imperial-candolim":[["primary","Hotel Exterior at Dusk","assets/img/hotels/regenta-central-imperial-candolim/00-primary.webp","assets/img/hotels/regenta-central-imperial-candolim/00-primary-sm.webp",1500,1060],["room","Deluxe Room","assets/img/hotels/regenta-central-imperial-candolim/01-room.webp","assets/img/hotels/regenta-central-imperial-candolim/01-room-sm.webp",1500,1000],["room","Club Room","assets/img/hotels/regenta-central-imperial-candolim/02-room.webp","assets/img/hotels/regenta-central-imperial-candolim/02-room-sm.webp",1500,934],["room","Imperial Suite","assets/img/hotels/regenta-central-imperial-candolim/03-room.webp","assets/img/hotels/regenta-central-imperial-candolim/03-room-sm.webp",1500,991],["gallery","Courtyard Pool","assets/img/hotels/regenta-central-imperial-candolim/04-gallery.webp","assets/img/hotels/regenta-central-imperial-candolim/04-gallery-sm.webp",1500,2250]],"regenta-resorts-sakleshpur":[["primary","Forest Veranda","assets/img/hotels/regenta-resorts-sakleshpur/00-primary.webp","assets/img/hotels/regenta-resorts-sakleshpur/00-primary-sm.webp",1500,1000],["room","Timber Cottage Suite","assets/img/hotels/regenta-resorts-sakleshpur/01-room.webp","assets/img/hotels/regenta-resorts-sakleshpur/01-room-sm.webp",1500,1000],["room","Cottage Room","assets/img/hotels/regenta-resorts-sakleshpur/02-room.webp","assets/img/hotels/regenta-resorts-sakleshpur/02-room-sm.webp",1500,1000],["room","Garden View Room","assets/img/hotels/regenta-resorts-sakleshpur/03-room.webp","assets/img/hotels/regenta-resorts-sakleshpur/03-room-sm.webp",1500,1000],["gallery","Hillside Exterior","assets/img/hotels/regenta-resorts-sakleshpur/04-gallery.webp","assets/img/hotels/regenta-resorts-sakleshpur/04-gallery-sm.webp",1500,1813]],"regenta-suites-gurugram":[["primary","Exterior at Twilight","assets/img/hotels/regenta-suites-gurugram/00-primary.webp","assets/img/hotels/regenta-suites-gurugram/00-primary-sm.webp",1500,1000],["room","Suite Living Room","assets/img/hotels/regenta-suites-gurugram/01-room.webp","assets/img/hotels/regenta-suites-gurugram/01-room-sm.webp",1500,1000],["room","Terrace Suite Bedroom","assets/img/hotels/regenta-suites-gurugram/02-room.webp","assets/img/hotels/regenta-suites-gurugram/02-room-sm.webp",1500,1000],["gallery","Private Terrace","assets/img/hotels/regenta-suites-gurugram/03-gallery.webp","assets/img/hotels/regenta-suites-gurugram/03-gallery-sm.webp",1500,1000]],"royal-orchid-beach-resort-spa-goa":[["primary","Beachfront Lawns & Resort","assets/img/hotels/royal-orchid-beach-resort-spa-goa/00-primary.webp","assets/img/hotels/royal-orchid-beach-resort-spa-goa/00-primary-sm.webp",1500,1096],["gallery","Lagoon Pool Aerial","assets/img/hotels/royal-orchid-beach-resort-spa-goa/01-gallery.webp","assets/img/hotels/royal-orchid-beach-resort-spa-goa/01-gallery-sm.webp",1500,1096],["room","Deluxe Garden Room","assets/img/hotels/royal-orchid-beach-resort-spa-goa/02-room.webp","assets/img/hotels/royal-orchid-beach-resort-spa-goa/02-room-sm.webp",1500,953],["room","Balcony Suite","assets/img/hotels/royal-orchid-beach-resort-spa-goa/03-room.webp","assets/img/hotels/royal-orchid-beach-resort-spa-goa/03-room-sm.webp",1500,886],["room","Club Room","assets/img/hotels/royal-orchid-beach-resort-spa-goa/04-room.webp","assets/img/hotels/royal-orchid-beach-resort-spa-goa/04-room-sm.webp",1500,1000],["room","Terrace Room","assets/img/hotels/royal-orchid-beach-resort-spa-goa/05-room.webp","assets/img/hotels/royal-orchid-beach-resort-spa-goa/05-room-sm.webp",1500,851]],"royal-orchid-brindavan-garden-palace-spa-mysore":[["primary","Illuminated Palace & Brindavan Gardens","assets/img/hotels/royal-orchid-brindavan-garden-palace-spa-mysore/00-primary.webp","assets/img/hotels/royal-orchid-brindavan-garden-palace-spa-mysore/00-primary-sm.webp",1500,1500],["gallery","Palace Facade & Lawns","assets/img/hotels/royal-orchid-brindavan-garden-palace-spa-mysore/01-gallery.webp","assets/img/hotels/royal-orchid-brindavan-garden-palace-spa-mysore/01-gallery-sm.webp",1500,1500],["room","Heritage King Room","assets/img/hotels/royal-orchid-brindavan-garden-palace-spa-mysore/02-room.webp","assets/img/hotels/royal-orchid-brindavan-garden-palace-spa-mysore/02-room-sm.webp",1280,854],["room","Palace King Suite","assets/img/hotels/royal-orchid-brindavan-garden-palace-spa-mysore/03-room.webp","assets/img/hotels/royal-orchid-brindavan-garden-palace-spa-mysore/03-room-sm.webp",1280,853],["room","Queen Heritage Room","assets/img/hotels/royal-orchid-brindavan-garden-palace-spa-mysore/04-room.webp","assets/img/hotels/royal-orchid-brindavan-garden-palace-spa-mysore/04-room-sm.webp",1280,854]],"royal-orchid-central-kireeti-hampi":[["primary","Hotel Dusk Facade","assets/img/hotels/royal-orchid-central-kireeti-hampi/00-primary.webp","assets/img/hotels/royal-orchid-central-kireeti-hampi/00-primary-sm.webp",1500,1104],["gallery","Lawns & Exterior","assets/img/hotels/royal-orchid-central-kireeti-hampi/01-gallery.webp","assets/img/hotels/royal-orchid-central-kireeti-hampi/01-gallery-sm.webp",1500,1141],["room","Presidential Suite","assets/img/hotels/royal-orchid-central-kireeti-hampi/02-room.webp","assets/img/hotels/royal-orchid-central-kireeti-hampi/02-room-sm.webp",1500,941],["room","Junior Suite","assets/img/hotels/royal-orchid-central-kireeti-hampi/03-room.webp","assets/img/hotels/royal-orchid-central-kireeti-hampi/03-room-sm.webp",1200,901],["room","Deluxe Room","assets/img/hotels/royal-orchid-central-kireeti-hampi/04-room.webp","assets/img/hotels/royal-orchid-central-kireeti-hampi/04-room-sm.webp",1500,789]],"royal-orchid-central-pune":[["primary","Rooftop Poolside & Cabanas","assets/img/hotels/royal-orchid-central-pune/00-primary.webp","assets/img/hotels/royal-orchid-central-pune/00-primary-sm.webp",1300,698],["gallery","Hotel Facade & Pool","assets/img/hotels/royal-orchid-central-pune/01-gallery.webp","assets/img/hotels/royal-orchid-central-pune/01-gallery-sm.webp",1200,1060],["room","Superior Room","assets/img/hotels/royal-orchid-central-pune/02-room.webp","assets/img/hotels/royal-orchid-central-pune/02-room-sm.webp",1400,735]],"royal-orchid-central-bangalore":[["primary","Wood-Paneled Dining Lounge","assets/img/hotels/royal-orchid-central-bangalore/00-primary.webp","assets/img/hotels/royal-orchid-central-bangalore/00-primary-sm.webp",1500,1000],["room","Club Room","assets/img/hotels/royal-orchid-central-bangalore/01-room.webp","assets/img/hotels/royal-orchid-central-bangalore/01-room-sm.webp",1500,1000],["gallery","Executive Bath","assets/img/hotels/royal-orchid-central-bangalore/02-gallery.webp","assets/img/hotels/royal-orchid-central-bangalore/02-gallery-sm.webp",1500,1114]],"royal-orchid-metropole-mysuru":[["primary","Heritage Facade","assets/img/hotels/royal-orchid-metropole-mysuru/00-primary.webp","assets/img/hotels/royal-orchid-metropole-mysuru/00-primary-sm.webp",1500,750],["dining","Colonial Veranda Dining","assets/img/hotels/royal-orchid-metropole-mysuru/01-dining.webp","assets/img/hotels/royal-orchid-metropole-mysuru/01-dining-sm.webp",1500,1000],["room","Heritage Four-Poster Room","assets/img/hotels/royal-orchid-metropole-mysuru/02-room.webp","assets/img/hotels/royal-orchid-metropole-mysuru/02-room-sm.webp",1500,1065],["room","Maharaja Suite","assets/img/hotels/royal-orchid-metropole-mysuru/03-room.webp","assets/img/hotels/royal-orchid-metropole-mysuru/03-room-sm.webp",1500,1001],["room","Deluxe Heritage Room","assets/img/hotels/royal-orchid-metropole-mysuru/04-room.webp","assets/img/hotels/royal-orchid-metropole-mysuru/04-room-sm.webp",1500,923],["gallery","Colonnade Entrance","assets/img/hotels/royal-orchid-metropole-mysuru/05-gallery.webp","assets/img/hotels/royal-orchid-metropole-mysuru/05-gallery-sm.webp",1500,1500]],"royal-orchid-resort-convention-centre-bangalore":[["primary","Resort Entrance & Palms","assets/img/hotels/royal-orchid-resort-convention-centre-bangalore/00-primary.webp","assets/img/hotels/royal-orchid-resort-convention-centre-bangalore/00-primary-sm.webp",1500,923],["room","Executive Cottage Suite","assets/img/hotels/royal-orchid-resort-convention-centre-bangalore/01-room.webp","assets/img/hotels/royal-orchid-resort-convention-centre-bangalore/01-room-sm.webp",1500,1004],["room","Deluxe Room","assets/img/hotels/royal-orchid-resort-convention-centre-bangalore/02-room.webp","assets/img/hotels/royal-orchid-resort-convention-centre-bangalore/02-room-sm.webp",1500,1001],["gallery","Private Garden Patio","assets/img/hotels/royal-orchid-resort-convention-centre-bangalore/03-gallery.webp","assets/img/hotels/royal-orchid-resort-convention-centre-bangalore/03-gallery-sm.webp",1500,1001],["gallery","Cottages by the Pond","assets/img/hotels/royal-orchid-resort-convention-centre-bangalore/04-gallery.webp","assets/img/hotels/royal-orchid-resort-convention-centre-bangalore/04-gallery-sm.webp",1500,2249]]};

  const sourceData = window.RCH_LIVE || window.RCH_INDEX || { cities: [] };
  const liveCities = sourceData.cities || [];
  const hotels = [];
  liveCities.forEach((c) => {
    const [cityName, region, state] = CITY_META[c.slug] || [c.name, 'north', ''];
    c.hotels.forEach((h) => {
      const kind = kindOf(h.name);
      const vm = VERIFIED_MEDIA[h.id];
      const primary = vm ? vm[0] : null;
      const fallbackImg = h.image && !h.image.endsWith('/') ? h.image : ((h.gallery && h.gallery[0]) || '');
      const verifiedGallery = vm ? vm.map((x) => ({ src: x[2], thumb: x[3], label: x[1], role: x[0], width: x[4], height: x[5] })) : null;
      hotels.push({
        ...h,
        image: primary ? primary[2] : fallbackImg,
        thumb: primary ? primary[3] : fallbackImg,
        imageSize: primary ? [primary[4], primary[5]] : null,
        gallery: vm ? vm.map((x) => x[2]) : (h.gallery || []),
        verifiedMedia: verifiedGallery,
        summary: tidy(h.summary || ''),
        city: cityName,
        citySlug: c.slug,
        state,
        region,
        brand: brandOf(h.name),
        kind,
        status: 'open',
        types: typesFor(c.slug, cityName, kind),
        amenities: [...new Set((h.amenities || []).map((a) => AMENITY_KEYS[a]).filter(Boolean))],
        ...HOTEL_OVERRIDES[h.id]
      });
    });
  });
  EXTRA_HOTELS.forEach((h) => {
    const [cityName, region, state] = CITY_META[h.citySlug];
    const vm = VERIFIED_MEDIA[h.id];
    const primary = vm ? vm[0] : null;
    hotels.push({
      city: cityName,
      state,
      region,
      gallery: vm ? vm.map((x) => x[2]) : [],
      verifiedMedia: vm ? vm.map((x) => ({ src: x[2], thumb: x[3], label: x[1], role: x[0], width: x[4], height: x[5] })) : null,
      distances: [],
      amenities: [],
      ...h,
      image: primary ? primary[2] : h.image,
      thumb: primary ? primary[3] : h.image
    });
  });

  const cities = Object.entries(CITY_META)
    .map(([slug, [name, region, state]]) => ({
      slug,
      name,
      region,
      state,
      hasStory: Boolean(destById[slug]),
      count: hotels.filter((h) => h.citySlug === slug && h.status !== 'upcoming').length,
      upcoming: hotels.filter((h) => h.citySlug === slug && h.status === 'upcoming').length
    }))
    .filter((c) => c.count || c.upcoming || c.hasStory)
    .sort((a, b) => a.name.localeCompare(b.name));
  const cityPage = (slug) => `${slug}-hotels.html`;

  const RESERVATION_ENGINE = 'https://reservations.royalorchidhotels.com/reservation';
  function bookingUrl(hotel, checkIn, checkOut) {
    if (!hotel || !hotel.bookingId) return 'https://reservations.royalorchidhotels.com/';
    const pad = (n) => String(n).padStart(2, '0');
    const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const today = new Date();
    const inDate = checkIn || iso(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1));
    const outDate = checkOut || iso(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2));
    const [y, m, d] = inDate.split('-').map(Number);
    const daysAhead = (new Date(y, m - 1, d) - today) / 86400000;
    const rlsa = daysAhead <= 3 ? 'B3' : daysAhead <= 7 ? 'B7' : daysAhead <= 15 ? 'B15' : 'B25';
    return `${RESERVATION_ENGINE}?propCode=${encodeURIComponent(hotel.bookingId)}&checkInDate=${inDate}&checkOutDate=${outDate}&rlsa=${rlsa}`;
  }

  const upcoming = {
    International: ['Regenta, Nepal'],
    North: ['Regenta, Marrievilla, Ambala', 'Regenta Resort, Bari Sadri, Chittorgarh', 'Regenta Resort, Pushkar', 'Regenta, Gurgaon, Sector 70', 'Regenta, Mussoorie', 'Regenta Place, Mall Road, Mussoorie', 'Regenta, Lucknow', 'Regenta, Varanasi', 'Regenta Place, Vrindavan', 'Regenta Place, Bathinda', 'Regenta Z, Amritsar', 'Regenta, Gwalior', 'Regenta, Jodhpur', 'Regenta Suites & Residences, Jaipur', 'Regenta Place, Sitara, Udaipur', 'Regenta Place, Jim Corbett', 'Regenta Z, Vrindavan', 'Regenta Z, Orai'],
    South: ['Z by Regenta, Airport Road, Bangalore', 'Regenta Resort, Kushal Nagar, Coorg', 'Crestoria, Goa', 'Regenta Baga Resort, Goa'],
    East: ['Regenta Inn, Tezpur, Assam', 'Regenta, Jamshedpur', 'Regenta Z, Vizag'],
    West: ['Regenta Forest Resort, Sasan Gir', 'Regenta Place, Rajkot', 'Regenta, Nanded', 'Regenta, Rajkot', 'Regenta Resort, Bhavnagar', 'Regenta, Dodamarg', 'Regenta Resort, Gir', 'Regenta Z, Dhule', 'Regenta Resort, Mulshi, Pune', 'Regenta Resort, Panchgani', 'Regenta Resort, Jabalpur', 'Crestoria, Bhopal', 'Regenta, Bhopal', 'Regenta Inn, Anjar', 'Regenta Resort, Saputara', 'Regenta, Mundra']
  };

  const heroSlides = [
    { image: 'assets/img/editorial/hero-goa-utorda.webp', place: 'Utorda, Goa', note: 'Royal Orchid Beach Resort & Spa' },
    { image: 'assets/img/editorial/hero-vadodara-palace.webp', place: 'Vadodara, Gujarat', note: 'Laxminarayan Palace Resort' },
    { image: 'assets/img/editorial/hero-mysore-brindavan.webp', place: 'Mysore, Karnataka', note: 'Royal Orchid Brindavan Garden Palace & Spa' },
    { image: 'assets/img/editorial/hero-bangalore-hrob.webp', place: 'Bengaluru, Karnataka', note: 'Hotel Royal Orchid' }
  ];

  const pageImages = {
    iconiqa: 'assets/img/editorial/hero-vadodara-palace.webp',
    wedding: 'assets/img/editorial/hero-goa-utorda.webp',
    destinationsHero: 'assets/img/editorial/hero-vadodara-palace.webp',
    hotelsHero: 'assets/img/editorial/hero-pool-vadodara.webp',
    weddingHero: 'assets/img/editorial/hero-goa-utorda.webp',
    wedding2: 'assets/img/editorial/hero-metropole-mysore.webp',
    celebration: 'assets/img/editorial/dining-metropole.webp',
    meeting: 'assets/img/editorial/resort-bangalore.webp',
    offersHero: 'assets/img/editorial/hero-goa-lagoon.webp',
    aboutHero: 'assets/img/editorial/hero-metropole-mysore.webp',
    contactHero: 'assets/img/editorial/hero-bangalore-hrob.webp'
  };

  window.RCH = {
    img,
    contact: {
      phone: '+91 7711000222',
      phoneHref: 'tel:+917711000222',
      reservationsUrl: 'https://reservations.royalorchidhotels.com/',
      manageBookingUrl: 'https://bookings.royalorchidhotels.com/property/5731/bookings/manage?_gl=1*1i7r0gv*_gcl_au*NDE2MTA3Mjk1LjE3OTM3ODM3Nzg.*_ga*ODQ4NDU4NTcuMTc5Mzc4Mzc3OA..*_ga_9K7NTB72KT*czE3OTYxMDY0NTckbzE5JGcxJHQxNzk2MTA2ODQ0JGo2MCRsMCRoMTQ5Mzk0ODczNQ..'
    },
    stats: [
      { value: 120, suffix: '+', label: 'Hotels & resorts' },
      { value: 85, suffix: '+', label: 'Locations' },
      { value: 170, suffix: '+', label: 'Restaurants' },
      { value: 2001, suffix: '', label: 'Founded in Bengaluru' }
    ],
    regions,
    experiences,
    destinations,
    brands,
    hotels,
    offers,
    categoryCities,
    cities,
    cityPage,
    bookingUrl,
    upcoming,
    heroSlides,
    pageImages
  };
})();
