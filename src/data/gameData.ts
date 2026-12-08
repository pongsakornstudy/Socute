import {
  GoodDeedMission,
  PetSpecies,
  SampleDeedPhoto,
  ShopItem,
} from '../types';

export const PET_SPECIES: PetSpecies[] = [
  {
    id: 'whiteCat',
    defaultName: 'โมจิ (Mochi)',
    thaiSpecies: 'น้องแมวขาวขนฟู',
    englishSpecies: 'Fluffy White Cat',
    tagline: 'ขี้อ้อน รักความสะอาด ชอบให้กำลังใจคนทำความดี!',
    cardBg: '#EDF8D8',
    cardAccent: '#FF9EC1',
    unlockCost: 0,
    voiceSound: 'เมี้ยว~ ♡',
    idleQuotes: [
      'เมี้ยว~ ♡ วันนี้ไปทำความดีที่โรงเรียนกันเถอะ!',
      'หนูรอขนมอร่อยๆ จากแต้มความดีอยู่นะ~',
      'ขอให้วันนี้เป็นวันที่น่ารักนะ! ♡',
      'มาเล่นกับโมจิหน่อยสิ~ เมี้ยว!',
    ],
    hungryQuotes: [
      'อ๊าาาา! หิวแล้วววว~ ถ่ายรูปทำความดีมาแลกอาหารหน่อย!',
      'ท้องร้องจ๊อกๆ แล้วเมี้ยว!! 🥣',
    ],
    happyQuotes: [
      'เย้~ รักเธอที่สุดเลย เมี้ยวว! ♡',
      'มีความสุขจังเลยยย~ ✨',
    ],
    eatingQuotes: [
      'งั่มๆ อร่อยจังเลยย! ขอบคุณที่ทำความดีนะ~ ♡',
      'อ้ามมม~ อาหารจากความดีอร่อยที่สุด!',
    ],
  },
  {
    id: 'puppy',
    defaultName: 'บราวนี่ (Brownie)',
    thaiSpecies: 'น้องหมาหูตก',
    englishSpecies: 'Floppy-Ear Puppy',
    tagline: 'ร่าเริง ซื่อสัตย์ กระดิกหางรอทุกครั้งที่เห็นเธอเก็บขยะ!',
    cardBg: '#DCF5E3',
    cardAccent: '#E39B62',
    unlockCost: 0,
    voiceSound: 'โฮ่งๆ! ♡',
    idleQuotes: [
      'โฮ่ง! ไปช่วยคุณครูถือของกันมั้ย?',
      'บราวนี่พร้อมลุยภารกิจความดีแล้วครับ!',
      'ลูบหัวบราวนี่หน่อยน้า~ ♡',
    ],
    hungryQuotes: [
      'โฮ่งงงงง! หิวข้าวแล้วววว~ 🦴',
      'อ๊าาาา ขอขนมหมาหน่อยค้าบ!',
    ],
    happyQuotes: [
      'หางกระดิกไม่หยุดเลย โฮ่งๆ! ✨',
      'เธอเป็นคนดีที่สุดในโรงเรียนเลย!',
    ],
    eatingQuotes: [
      'งั่มๆๆ กรุบกรอบอร่อยมากโฮ่ง! ♡',
      'อ้ามมม~ มีแรงวิ่งเล่นทั้งวันเลย!',
    ],
  },
  {
    id: 'hamster',
    defaultName: 'พุดดิ้ง (Pudding)',
    thaiSpecies: 'น้องแฮมสเตอร์แก้มตุ่ย',
    englishSpecies: 'Chubby Hamster',
    tagline: 'แก้มป่องน่ารัก ชอบสะสมเมล็ดทานตะวันและแต้มความดี!',
    cardBg: '#FFE3EC',
    cardAccent: '#F3A85A',
    unlockCost: 0,
    voiceSound: 'จี๊ดๆ~ ♡',
    idleQuotes: [
      'จี๊ดๆ~ แก้มพุดดิ้งยังว่าง ใส่ขนมได้อีกนะ!',
      'ปิดไฟปิดพัดลมก่อนออกจากห้องด้วยนะจี๊ด~',
      'วันนี้เธอเก่งมากเลยนะ! ♡',
    ],
    hungryQuotes: [
      'อ๊าาาา! แก้มแฟบแล้วว หิวเมล็ดทานตะวัน!! 🌻',
      'จี๊ดดดด! เติมอาหารให้พุดดิ้งหน่อย~',
    ],
    happyQuotes: [
      'พุดดิ้งดีใจจนตัวกลมเลยจี๊ด! ✨',
      'งุ้ยยย น่ารักที่สุดเลย~ ♡',
    ],
    eatingQuotes: [
      'งั่มๆ เคี้ยวตุ้ยๆ อร่อยจังเลยจี๊ด! ♡',
      'แก้มตุ่ยเต็มไปด้วยความสุขแล้ว~',
    ],
  },
  {
    id: 'glassesCat',
    defaultName: 'คุณมิลค์ (Milk)',
    thaiSpecies: 'น้องแมวใส่แว่น',
    englishSpecies: 'Scholar Glasses Cat',
    tagline: 'เด็กเรียนสุดคิวท์ ชอบช่วยเพื่อนติวหนังสือและจัดห้องสมุด!',
    cardBg: '#FFE7F1',
    cardAccent: '#F47BA6',
    unlockCost: 0,
    voiceSound: 'เมี้ยว~ 🤓',
    idleQuotes: [
      'อย่าลืมช่วยเพื่อนติวหนังสือก่อนสอบนะ เมี้ยว~',
      'จัดหนังสือเข้าชั้นเรียบร้อย AI ให้คะแนนเต็มแน่!',
      'ความฉลาดต้องมาคู่กับจิตใจดีนะ ♡',
    ],
    hungryQuotes: [
      'อ๊าาา! อ่านหนังสือจนพลังงานหมดแล้ว ขออาหารด่วน!! 📚',
      'เมี้ยววว~ สมองต้องการน้ำตาลแล้ว!',
    ],
    happyQuotes: [
      'เก่งมาก! ระดับเกรด 4.00 ความดีเลย! ✨',
      'แว่นจะหลุดแล้วเพราะดีใจเกินไป~ ♡',
    ],
    eatingQuotes: [
      'งั่มๆ เติมพลังสมองเรียบร้อย เมี้ยว! ♡',
      'อร่อยมีประโยชน์สุดๆ เลย~',
    ],
  },
  {
    id: 'budgie',
    defaultName: 'เลมอน (Lemon)',
    thaiSpecies: 'น้องนกหงส์หยก',
    englishSpecies: 'Sunny Budgie',
    tagline: 'เสียงเจื้อยแจ้วสดใส ชอบต้นไม้สีเขียวและสวนโรงเรียน!',
    cardBg: '#DCEBFF',
    cardAccent: '#F4D348',
    unlockCost: 200,
    voiceSound: 'จิ๊บๆ! 🎵',
    idleQuotes: [
      'จิ๊บๆ~ วันนี้รดน้ำต้นไม้ที่โรงเรียนหรือยัง?',
      'ร้องเพลงให้คนใจดีฟังนะ จิ๊บๆ ♪',
      'อากาศดีจังเลย บินวนรอบห้องดีกว่า!',
    ],
    hungryQuotes: [
      'จิ๊บบบบบ!! หิวแล้ววว ขออาหารนกหน่อย!! 🌾',
      'อ๊าาาา! ปีกจะหมดแรงบินแล้ว~',
    ],
    happyQuotes: [
      'จิ๊บๆ! กระพือปีกรัวๆ เลย ดีใจจัง! ✨',
      'เพลงแห่งความสุขดังไปทั้งโรงเรียน~ ♡',
    ],
    eatingQuotes: [
      'จิกๆๆ งั่มๆ อร่อยสดชื่นจังเลยจิ๊บ! ♡',
      'ขอบคุณนะคนใจดี~ 🎵',
    ],
  },
  {
    id: 'turtle',
    defaultName: 'มัทฉะ (Matcha)',
    thaiSpecies: 'น้องเต่ากระดองสวย',
    englishSpecies: 'Matcha Turtle',
    tagline: 'ใจเย็น รักษ์โลก ชอบให้ทุกคนแยกขยะรีไซเคิลช่วยธรรมชาติ!',
    cardBg: '#FFF7CE',
    cardAccent: '#69B86B',
    unlockCost: 250,
    voiceSound: 'งึมงำ~ 🌿',
    idleQuotes: [
      'ค่อยๆ ทำความดีทุกวัน โลกของเราจะสวยขึ้นนะ 🌿',
      'แยกขวดพลาสติกถูกถัง ช่วยเพื่อนเต่าในทะเลด้วยนะ!',
      'ช้าๆ แต่มั่นคง มัทฉะเป็นกำลังใจให้~ ♡',
    ],
    hungryQuotes: [
      'อ๊าาาา!! ผักกาดหอมของมัทฉะอยู่ไหนนน! 🥬',
      'หิวจนจะหดหัวเข้ากระดองแล้วว~',
    ],
    happyQuotes: [
      'เย้~ มัทฉะยิ้มแก้มปริเลย! 🌿✨',
      'ขอบคุณที่ช่วยรักษ์โลกนะ~ ♡',
    ],
    eatingQuotes: [
      'กร๊อบๆ ผักสดอร่อยที่สุดเลย~ ♡',
      'อ้ามมม~ กระดองเงาวิ้งเลย!',
    ],
  },
  {
    id: 'duck',
    defaultName: 'เป็ดน้อย (Ducky)',
    thaiSpecies: 'น้องเป็ดอ้วนกลม',
    englishSpecies: 'Plump Little Duck',
    tagline: 'อารมณ์ดีเสียงดัง ก๊าบๆ ชอบให้กำลังใจแบบสุดพลัง!',
    cardBg: '#DFF7F8',
    cardAccent: '#F5B041',
    unlockCost: 300,
    voiceSound: 'ก๊าบๆ! 💦',
    idleQuotes: [
      'ก๊าบๆ! ปิดก๊อกน้ำให้สนิทหลังล้างมือด้วยนะ!',
      'เดินเตาะแตะไปทำความดีกันเถอะ ก๊าบ~',
      'เป็ดน้อยพร้อมเชียร์เธอเต็มร้อยเลย! ♡',
    ],
    hungryQuotes: [
      'ก๊าาาาาาบ!! หิวมากกกก ก๊าบๆๆ!! 🥣',
      'อ๊าาาา! พุงเป็ดแบนหมดแล้วว!',
    ],
    happyQuotes: [
      'ก๊าบๆ! กระพือปีกดีใจสุดขีดเลย! ✨',
      'น่ารักที่สุดเลยก๊าบ~ ♡',
    ],
    eatingQuotes: [
      'งั่มๆ ก๊าบๆ อร่อยจนต้องขยับปีก! ♡',
      'อิ่มพุงกางแล้วก๊าบบ~',
    ],
  },
  {
    id: 'chicken',
    defaultName: 'กุ๊กกิ๊ก (Kuk-Kik)',
    thaiSpecies: 'น้องไก่หงอนแดง',
    englishSpecies: 'Rosy Comb Hen',
    tagline: 'ตื่นเช้ามาโรงเรียนตรงเวลา พร้อมปลุกพลังความดีทุกเช้า!',
    cardBg: '#FFE6D4',
    cardAccent: '#EA5D52',
    unlockCost: 350,
    voiceSound: 'กุ๊กๆ! ☀️',
    idleQuotes: [
      'เอ้กอี๊เอ้กเอ้ก! มาโรงเรียนเช้าวันนี้เก่งมากเลย!',
      'จัดโต๊ะเก้าอี้ให้เป็นระเบียบกันเถอะ กุ๊กๆ~',
      'หงอนรูปหัวใจส่งรักให้เธอนะ ♡',
    ],
    hungryQuotes: [
      'กระต๊ากกกก!! หิวข้าวโพดแล้ววว!! 🌽',
      'อ๊าาาา! กุ๊กกิ๊กหมดแรงขันแล้ว~',
    ],
    happyQuotes: [
      'กุ๊กๆ! หงอนหัวใจเต้นตึกตักเลย! ✨',
      'ภูมิใจในตัวเธอมากเลยกุ๊ก! ♡',
    ],
    eatingQuotes: [
      'จิกๆ งั่มๆ อร่อยสุดๆ เลยกระต๊าก! ♡',
      'เติมพลังพร้อมตื่นเช้าพรุ่งนี้แล้ว~',
    ],
  },
];

export const GOOD_DEED_MISSIONS: GoodDeedMission[] = [
  {
    id: 'pick-litter',
    title: 'เก็บขยะในโรงเรียนลงถัง',
    description: 'ถ่ายรูปขณะเก็บขยะหรือทิ้งขยะในบริเวณโรงเรียนให้สะอาดเรียบร้อย',
    category: 'daily',
    pointsReward: 40,
    foodReward: 2,
    emoji: '♻️',
    aiKeywords: ['ขยะ', 'ขวดพลาสติก', 'ถังขยะ', 'ความสะอาด', 'โรงเรียน'],
    targetCount: 1,
    requiresPhoto: true,
  },
  {
    id: 'water-plants',
    title: 'รดน้ำต้นไม้ในสวนโรงเรียน',
    description: 'ถ่ายรูปตอนช่วยดูแลรดน้ำต้นไม้หรือดอกไม้ในโรงเรียน',
    category: 'daily',
    pointsReward: 35,
    foodReward: 2,
    emoji: '🌱',
    aiKeywords: ['ต้นไม้', 'บัวรดน้ำ', 'สวน', 'ธรรมชาติ', 'ใบไม้สีเขียว'],
    targetCount: 1,
    requiresPhoto: true,
  },
  {
    id: 'tidy-classroom',
    title: 'ช่วยครูจัดหนังสือ / ทำความสะอาดห้องเรียน',
    description: 'ถ่ายรูปขณะช่วยจัดโต๊ะ ลบกระดาน หรือเรียงหนังสือในห้องเรียน/ห้องสมุด',
    category: 'daily',
    pointsReward: 50,
    foodReward: 3,
    emoji: '📚',
    aiKeywords: ['หนังสือ', 'โต๊ะเรียน', 'ห้องเรียน', 'ระเบียบ', 'ช่วยครู'],
    targetCount: 1,
    requiresPhoto: true,
  },
  {
    id: 'save-energy',
    title: 'ปิดไฟ-พัดลมก่อนออกจากห้อง',
    description: 'ถ่ายรูปสวิตช์ไฟหรือห้องเรียนที่ปิดไฟและพัดลมเรียบร้อยเพื่อประหยัดพลังงาน',
    category: 'daily',
    pointsReward: 30,
    foodReward: 1,
    emoji: '💡',
    aiKeywords: ['สวิตช์ไฟ', 'ประหยัดพลังงาน', 'ปิดไฟ', 'ห้องเรียน'],
    targetCount: 1,
    requiresPhoto: true,
  },
  {
    id: 'feed-pet-once',
    title: 'ให้อาหารสัตว์เลี้ยง 1 ครั้ง',
    description: 'นำอาหารที่ได้จากการทำความดีมาป้อนให้น้องอิ่มอร่อย',
    category: 'daily',
    pointsReward: 15,
    foodReward: 0,
    emoji: '🥣',
    aiKeywords: [],
    targetCount: 1,
    requiresPhoto: false,
  },
  {
    id: 'play-with-pet',
    title: 'เล่นกับสัตว์เลี้ยงให้มีความสุข',
    description: 'กดปุ่มเล่นด้วยกันหรือคลิกลูบหัวน้องในห้อง',
    category: 'daily',
    pointsReward: 15,
    foodReward: 0,
    emoji: '🎮',
    aiKeywords: [],
    targetCount: 1,
    requiresPhoto: false,
  },
  {
    id: 'recycle-sort',
    title: 'แยกขยะรีไซเคิล 3 ชนิด',
    description: 'ถ่ายรูปการคัดแยกขวดพลาสติก กระดาษ หรือกระป๋องลงถังแยกประเภท',
    category: 'weekly',
    pointsReward: 80,
    foodReward: 4,
    emoji: '🌍',
    aiKeywords: ['ถังแยกขยะ', 'รีไซเคิล', 'ขวดพลาสติก', 'รักษ์โลก'],
    targetCount: 1,
    requiresPhoto: true,
  },
  {
    id: 'help-friend',
    title: 'ช่วยเพื่อนติวหนังสือ / แบ่งปันอุปกรณ์',
    description: 'ถ่ายรูปบรรยากาศการช่วยเพื่อนทำการบ้านหรือแบ่งปันสิ่งของ',
    category: 'weekly',
    pointsReward: 70,
    foodReward: 3,
    emoji: '🤝',
    aiKeywords: ['การเรียน', 'สมุด', 'เพื่อน', 'แบ่งปัน', 'โต๊ะเรียน'],
    targetCount: 1,
    requiresPhoto: true,
  },
  {
    id: 'good-deed-hero',
    title: 'ฮีโร่ความดีประจำวัน (ส่งภาพผ่าน AI 3 ครั้ง)',
    description: 'ส่งหลักฐานการทำความดีผ่านระบบ AI ครบ 3 ครั้ง รับโบนัสพิเศษ!',
    category: 'special',
    pointsReward: 120,
    foodReward: 5,
    emoji: '🏆',
    aiKeywords: [],
    targetCount: 3,
    requiresPhoto: false,
  },
  {
    id: 'volunteer-day',
    title: 'จิตอาสาพัฒนาโรงเรียน',
    description: 'ถ่ายรูปกิจกรรมจิตอาสาทำความสะอาดบริเวณกว้างในโรงเรียนกับเพื่อนๆ',
    category: 'special',
    pointsReward: 150,
    foodReward: 6,
    emoji: '🌸',
    aiKeywords: ['จิตอาสา', 'ไม้กวาด', 'ความสะอาด', 'นักเรียน'],
    targetCount: 1,
    requiresPhoto: true,
  },
];

export const SHOP_ITEMS: ShopItem[] = [
  // Food
  {
    id: 'food-kibble',
    name: 'อาหารเม็ดหัวใจ',
    englishName: 'Heart Kibble',
    category: 'food',
    price: 40,
    description: 'อาหารพื้นฐานแสนอร่อย เติมพลัง +22 และความสุข +10',
    emoji: '🥣',
    energyBoost: 22,
    happinessBoost: 10,
  },
  {
    id: 'food-cookie',
    name: 'คุกกี้นมสด',
    englishName: 'Milk Cookie',
    category: 'food',
    price: 75,
    description: 'คุกกี้หอมกรุ่น น้องเคี้ยวเพลิน พลัง +30 ความสุข +20',
    emoji: '🍪',
    energyBoost: 30,
    happinessBoost: 20,
  },
  {
    id: 'food-cake',
    name: 'เค้กสตรอว์เบอร์รี',
    englishName: 'Strawberry Cake',
    category: 'food',
    price: 120,
    description: 'ขนมหวานสุดหรูสีชมพู พลัง +45 ความสุข +35!',
    emoji: '🍰',
    energyBoost: 45,
    happinessBoost: 35,
  },
  // Accessories
  {
    id: 'acc-pink-bow',
    name: 'โบว์ชมพูพาสเทล',
    englishName: 'Pastel Pink Bow',
    category: 'accessory',
    price: 0,
    description: 'โบว์น่ารักติดหูน้อง สไตล์ Pet Paradise',
    emoji: '🎀',
    accessoryId: 'pink-bow',
  },
  {
    id: 'acc-round-glasses',
    name: 'แว่นตากลมสีชมพู',
    englishName: 'Pink Round Glasses',
    category: 'accessory',
    price: 140,
    description: 'ใส่แล้วดูฉลาดน่ารักเหมือนเด็กเรียนดีเด่น',
    emoji: '👓',
    accessoryId: 'round-glasses',
  },
  {
    id: 'acc-blue-scarf',
    name: 'ผ้าพันคอสีฟ้าพาสเทล',
    englishName: 'Sky Blue Scarf',
    category: 'accessory',
    price: 160,
    description: 'ผ้าพันคออบอุ่นนุ่มนิ่ม สดใสทุกฤดู',
    emoji: '🧣',
    accessoryId: 'blue-scarf',
  },
  {
    id: 'acc-flower-crown',
    name: 'มงกุฎดอกซากุระ',
    englishName: 'Sakura Crown',
    category: 'accessory',
    price: 220,
    description: 'มงกุฎดอกไม้สีชมพูอ่อน น่ารักละมุนสุดๆ',
    emoji: '🌸',
    accessoryId: 'flower-crown',
  },
  {
    id: 'acc-princess-crown',
    name: 'มงกุฎเจ้าหญิงทองคำ',
    englishName: 'Golden Crown',
    category: 'accessory',
    price: 300,
    description: 'สำหรับคนดีระดับท็อปของโรงเรียน!',
    emoji: '👑',
    accessoryId: 'princess-crown',
  },
  {
    id: 'acc-student-cap',
    name: 'หมวกนักเรียนดีเด่น',
    englishName: 'Honor Student Cap',
    category: 'accessory',
    price: 180,
    description: 'หมวกเกียรติยศสำหรับนักเรียนจิตอาสา',
    emoji: '🎓',
    accessoryId: 'student-cap',
  },
  // Furniture
  {
    id: 'furn-paw-bed',
    name: 'เบาะนอนอุ้งเท้าชมพู',
    englishName: 'Pink Paw Bed',
    category: 'furniture',
    price: 0,
    description: 'เบาะนอนนุ่มฟูลายอุ้งเท้าประจำห้อง',
    emoji: '🛏️',
    furnitureId: 'paw-bed',
  },
  {
    id: 'furn-teddy-bear',
    name: 'ตุ๊กตาหมีโบว์ชมพู',
    englishName: 'Ribbon Teddy Bear',
    category: 'furniture',
    price: 0,
    description: 'เพื่อนตุ๊กตาหมีตัวนุ่มข้างหน้าต่าง',
    emoji: '🧸',
    furnitureId: 'teddy-bear',
  },
  {
    id: 'furn-cat-condo',
    name: 'คอนโดปีนป่ายพาสเทล',
    englishName: 'Pastel Pet Tower',
    category: 'furniture',
    price: 320,
    description: 'คอนโดสัตว์เลี้ยงตั้งในห้องให้น้องปีนเล่น',
    emoji: '🏰',
    furnitureId: 'cat-condo',
  },
  {
    id: 'furn-fairy-lights',
    name: 'ไฟประดับดาวระยิบ',
    englishName: 'Starry Fairy Lights',
    category: 'furniture',
    price: 200,
    description: 'ประดับไฟกระพริบสีอุ่นด้านบนห้อง',
    emoji: '✨',
    furnitureId: 'fairy-lights',
  },
  {
    id: 'furn-sakura-plant',
    name: 'ต้นซากุระจิ๋วในกระถาง',
    englishName: 'Mini Sakura Bonsai',
    category: 'furniture',
    price: 240,
    description: 'เพิ่มบรรยากาศธรรมชาติสีชมพูในห้อง',
    emoji: '🌺',
    furnitureId: 'sakura-plant',
  },
  // Toys
  {
    id: 'toy-yarn',
    name: 'ลูกไหมพรมสีชมพู',
    englishName: 'Pink Yarn Ball',
    category: 'toy',
    price: 110,
    description: 'เพิ่มโบนัสความสุขเมื่อกดปุ่มเล่นด้วยกัน (+10 ความสุขพิเศษ)',
    emoji: '🧶',
    happinessBoost: 25,
  },
  {
    id: 'toy-bell',
    name: 'ไม้ตกแมวกระดิ่งดาว',
    englishName: 'Starry Wand Toy',
    category: 'toy',
    price: 160,
    description: 'ของเล่นสุดโปรดทำให้น้องกระโดดดึ๋งๆ ด้วยความดีใจ',
    emoji: '🪄',
    happinessBoost: 32,
  },
];

export const SAMPLE_DEED_PHOTOS: SampleDeedPhoto[] = [
  {
    id: 'sample-litter',
    missionId: 'pick-litter',
    title: 'เก็บขวดพลาสติกลงถังแยกขยะ',
    caption: 'เก็บขวดน้ำพลาสติกบริเวณสนามโรงเรียนทิ้งลงถังรีไซเคิลครับ',
    isPositive: true,
    sceneType: 'litter',
    badgeText: 'ผ่าน AI แน่นอน ✓',
  },
  {
    id: 'sample-plants',
    missionId: 'water-plants',
    title: 'รดน้ำต้นไม้แปลงเกษตรโรงเรียน',
    caption: 'ช่วยรดน้ำดอกไม้และต้นไม้หน้าอาคารเรียนตอนพักกลางวันค่ะ',
    isPositive: true,
    sceneType: 'plants',
    badgeText: 'ผ่าน AI แน่นอน ✓',
  },
  {
    id: 'sample-books',
    missionId: 'tidy-classroom',
    title: 'ช่วยครูจัดเรียงหนังสือห้องสมุด',
    caption: 'เรียงหนังสือเข้าชั้นและจัดโต๊ะเรียนให้เป็นระเบียบหลังเลิกเรียน',
    isPositive: true,
    sceneType: 'books',
    badgeText: 'ผ่าน AI แน่นอน ✓',
  },
  {
    id: 'sample-lights',
    missionId: 'save-energy',
    title: 'ปิดสวิตช์ไฟ-พัดลมก่อนกลับบ้าน',
    caption: 'ตรวจสอบและปิดสวิตช์ไฟพัดลมห้อง ม.4/2 เรียบร้อยก่อนออกจากห้อง',
    isPositive: true,
    sceneType: 'lights',
    badgeText: 'ผ่าน AI แน่นอน ✓',
  },
  {
    id: 'sample-negative',
    missionId: 'pick-litter',
    title: 'ทดสอบส่งภาพไม่ตรงภารกิจ (เล่นเกม)',
    caption: 'ลองส่งภาพหน้าจอมือถือเล่นเกมเพื่อทดสอบระบบ AI ตรวจสอบความถูกต้อง',
    isPositive: false,
    sceneType: 'negative-game',
    badgeText: 'ทดสอบ AI ปฏิเสธ ✗',
  },
];

/**
 * Generates crisp illustrated SVG data URLs for the 1-click sample school photos
 * so the demo works immediately offline and looks super appealing!
 */
export function generateSamplePhotoDataUrl(
  sceneType: SampleDeedPhoto['sceneType']
): string {
  let inner = '';

  if (sceneType === 'litter') {
    inner = `
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D7F3FF"/>
          <stop offset="100%" stop-color="#FFF5F8"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#sky)"/>
      <!-- School building background -->
      <rect x="30" y="90" width="260" height="165" rx="12" fill="#FFE7D6" stroke="#D9A890" stroke-width="3"/>
      <polygon points="20,95 160,35 300,95" fill="#F28FA8"/>
      <rect x="60" y="125" width="42" height="42" rx="6" fill="#C4E9FF" stroke="#E2B29C" stroke-width="3"/>
      <rect x="125" y="125" width="42" height="42" rx="6" fill="#C4E9FF" stroke="#E2B29C" stroke-width="3"/>
      <rect x="190" y="125" width="42" height="42" rx="6" fill="#C4E9FF" stroke="#E2B29C" stroke-width="3"/>
      <!-- Grass -->
      <rect x="0" y="250" width="600" height="150" fill="#B9E6A8"/>
      <path d="M0,255 Q150,235 300,255 T600,255 L600,400 L0,400 Z" fill="#A5DC92"/>
      <!-- Recycling Bin -->
      <rect x="360" y="175" width="125" height="165" rx="14" fill="#FFD966" stroke="#C99A2E" stroke-width="4"/>
      <rect x="348" y="155" width="149" height="28" rx="10" fill="#F7C948" stroke="#C99A2E" stroke-width="4"/>
      <rect x="390" y="195" width="65" height="22" rx="8" fill="#5D4037" opacity="0.25"/>
      <text x="422" y="275" text-anchor="middle" font-size="44">♻️</text>
      <text x="422" y="318" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#7D5A11">รีไซเคิล</text>
      <!-- Student Hand dropping plastic bottle -->
      <path d="M180,140 C245,140 295,120 352,132 C372,136 376,162 356,166 L265,172 L180,185 Z" fill="#FFE0C8" stroke="#C48F73" stroke-width="3"/>
      <rect x="165" y="132" width="48" height="62" rx="10" fill="#FFFFFF" stroke="#B6C4D8" stroke-width="3"/>
      <!-- Plastic bottle -->
      <g transform="translate(362, 125) rotate(22)">
        <rect x="0" y="12" width="32" height="64" rx="10" fill="#A8E4FF" fill-opacity="0.88" stroke="#53A8D8" stroke-width="3"/>
        <rect x="8" y="0" width="16" height="14" rx="4" fill="#4BA3D9"/>
        <rect x="2" y="34" width="28" height="16" fill="#F48FB1" opacity="0.85"/>
      </g>
      <!-- Sparkles -->
      <text x="495" y="135" font-size="32">✨</text>
      <text x="310" y="105" font-size="26">✨</text>
      <rect x="18" y="18" width="210" height="34" rx="17" fill="#FFFFFF" fill-opacity="0.85"/>
      <text x="123" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#6D4352">📷 ภาพตัวอย่าง: เก็บขยะในโรงเรียน</text>
    `;
  } else if (sceneType === 'plants') {
    inner = `
      <defs>
        <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF2D6"/>
          <stop offset="100%" stop-color="#E7F8E8"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#sky2)"/>
      <circle cx="515" cy="70" r="38" fill="#FFE07D"/>
      <!-- Garden soil & grass -->
      <rect x="0" y="275" width="600" height="125" fill="#9ED888"/>
      <rect x="90" y="295" width="420" height="75" rx="22" fill="#A67458" stroke="#7E523A" stroke-width="4"/>
      <!-- Potted / Garden Plants & Flowers -->
      <g transform="translate(155, 220)">
        <path d="M25,85 L25,35" stroke="#4D9B52" stroke-width="7" stroke-linecap="round"/>
        <ellipse cx="10" cy="58" rx="18" ry="10" transform="rotate(-25 10 58)" fill="#6EC26E"/>
        <ellipse cx="42" cy="52" rx="18" ry="10" transform="rotate(25 42 52)" fill="#6EC26E"/>
        <circle cx="25" cy="24" r="18" fill="#FF9EBF"/>
        <circle cx="25" cy="24" r="8" fill="#FFE066"/>
      </g>
      <g transform="translate(270, 200)">
        <path d="M30,105 L30,38" stroke="#3F8E47" stroke-width="8" stroke-linecap="round"/>
        <ellipse cx="10" cy="68" rx="22" ry="12" transform="rotate(-30 10 68)" fill="#62BA65"/>
        <ellipse cx="52" cy="60" rx="22" ry="12" transform="rotate(28 52 60)" fill="#62BA65"/>
        <circle cx="30" cy="28" r="22" fill="#FFB3CE"/>
        <circle cx="30" cy="28" r="10" fill="#FFD954"/>
      </g>
      <g transform="translate(390, 225)">
        <path d="M25,80 L25,35" stroke="#4D9B52" stroke-width="7" stroke-linecap="round"/>
        <ellipse cx="10" cy="55" rx="16" ry="9" transform="rotate(-20 10 55)" fill="#78CA76"/>
        <circle cx="25" cy="25" r="16" fill="#FFCE73"/>
        <circle cx="25" cy="25" r="7" fill="#FFFFFF"/>
      </g>
      <!-- Cute Pink Watering Can -->
      <g transform="translate(290, 68) rotate(-20)">
        <rect x="45" y="40" width="115" height="82" rx="18" fill="#FF92B7" stroke="#D9658D" stroke-width="4"/>
        <path d="M160,55 C195,55 195,112 160,112" fill="none" stroke="#D9658D" stroke-width="9" stroke-linecap="round"/>
        <path d="M45,86 L-12,50 L-4,34 L45,62 Z" fill="#FF92B7" stroke="#D9658D" stroke-width="4"/>
        <ellipse cx="-12" cy="41" rx="12" ry="18" fill="#FFD3E2" stroke="#D9658D" stroke-width="3"/>
      </g>
      <!-- Water droplets -->
      <g fill="#6ECBFF">
        <circle cx="255" cy="145" r="5"/><circle cx="236" cy="168" r="6"/><circle cx="268" cy="176" r="5"/>
        <circle cx="215" cy="196" r="6"/><circle cx="246" cy="202" r="5"/><circle cx="282" cy="195" r="5"/>
        <circle cx="198" cy="224" r="5"/><circle cx="235" cy="228" r="6"/>
      </g>
      <rect x="18" y="18" width="215" height="34" rx="17" fill="#FFFFFF" fill-opacity="0.88"/>
      <text x="125" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#6D4352">📷 ภาพตัวอย่าง: รดน้ำต้นไม้โรงเรียน</text>
    `;
  } else if (sceneType === 'books') {
    inner = `
      <rect width="600" height="400" fill="#FFF3E9"/>
      <!-- Library Shelf -->
      <rect x="75" y="55" width="450" height="295" rx="16" fill="#E3B387" stroke="#B68255" stroke-width="5"/>
      <rect x="98" y="78" width="404" height="115" rx="8" fill="#C99669"/>
      <rect x="98" y="212" width="404" height="115" rx="8" fill="#C99669"/>
      <!-- Top Shelf Books (Neatly Arranged) -->
      <rect x="112" y="96" width="32" height="97" rx="4" fill="#FF9BB8" stroke="#C96985" stroke-width="2.5"/>
      <rect x="148" y="88" width="36" height="105" rx="4" fill="#9BD4FF" stroke="#5A9DD1" stroke-width="2.5"/>
      <rect x="188" y="100" width="28" height="93" rx="4" fill="#FFE082" stroke="#CAA845" stroke-width="2.5"/>
      <rect x="220" y="92" width="34" height="101" rx="4" fill="#A9E5B5" stroke="#62AB72" stroke-width="2.5"/>
      <rect x="258" y="95" width="30" height="98" rx="4" fill="#D4B5FF" stroke="#926DC7" stroke-width="2.5"/>
      <rect x="292" y="90" width="38" height="103" rx="4" fill="#FFB899" stroke="#C97D5C" stroke-width="2.5"/>
      <!-- Hand placing a book -->
      <g transform="translate(345, 92) rotate(-8)">
        <rect x="0" y="0" width="34" height="96" rx="5" fill="#FF85AB" stroke="#C75278" stroke-width="3"/>
        <line x1="8" y1="20" x2="26" y2="20" stroke="#FFF" stroke-width="3"/>
      </g>
      <path d="M485,152 C435,148 405,138 378,144 C362,147 360,168 378,173 L485,186 Z" fill="#FFE0C8" stroke="#C48F73" stroke-width="3"/>
      <!-- Bottom Shelf Books -->
      <rect x="114" y="232" width="34" height="95" rx="4" fill="#B2DFDB" stroke="#69A19C" stroke-width="2.5"/>
      <rect x="152" y="226" width="32" height="101" rx="4" fill="#FFCCBC" stroke="#C78A78" stroke-width="2.5"/>
      <rect x="188" y="238" width="40" height="89" rx="4" fill="#FFF59D" stroke="#C2B654" stroke-width="2.5"/>
      <rect x="232" y="228" width="30" height="99" rx="4" fill="#F8BBD0" stroke="#C27893" stroke-width="2.5"/>
      <text x="430" y="285" font-size="34">✨</text>
      <rect x="18" y="18" width="225" height="34" rx="17" fill="#FFFFFF" fill-opacity="0.9"/>
      <text x="130" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#6D4352">📷 ภาพตัวอย่าง: จัดหนังสือห้องสมุด</text>
    `;
  } else if (sceneType === 'lights') {
    inner = `
      <rect width="600" height="400" fill="#F6EEF2"/>
      <!-- Classroom Wall & Window -->
      <rect x="40" y="55" width="210" height="170" rx="10" fill="#D5ECFF" stroke="#D7B7C2" stroke-width="5"/>
      <line x1="145" y1="55" x2="145" y2="225" stroke="#D7B7C2" stroke-width="5"/>
      <line x1="40" y1="140" x2="250" y2="140" stroke="#D7B7C2" stroke-width="5"/>
      <!-- Switch Panel -->
      <rect x="330" y="110" width="160" height="190" rx="18" fill="#FFFFFF" stroke="#E0C8D0" stroke-width="5"/>
      <rect x="362" y="142" width="40" height="62" rx="8" fill="#FFE6EF" stroke="#DF9BB3" stroke-width="3"/>
      <rect x="418" y="142" width="40" height="62" rx="8" fill="#FFE6EF" stroke="#DF9BB3" stroke-width="3"/>
      <rect x="368" y="172" width="28" height="24" rx="4" fill="#F38BAE"/>
      <rect x="424" y="172" width="28" height="24" rx="4" fill="#F38BAE"/>
      <text x="382" y="232" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#8B6472">ไฟ OFF</text>
      <text x="438" y="232" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#8B6472">พัดลม OFF</text>
      <!-- Green eco sticker -->
      <rect x="355" y="252" width="110" height="28" rx="14" fill="#D7F5D3"/>
      <text x="410" y="271" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="12" fill="#3B7A37">🌿 ประหยัดไฟ</text>
      <!-- Finger pressing switch OFF -->
      <path d="M590,235 C525,212 490,192 454,185 C440,183 438,200 450,206 L535,256 Z" fill="#FFE0C8" stroke="#C48F73" stroke-width="3"/>
      <rect x="18" y="18" width="225" height="34" rx="17" fill="#FFFFFF" fill-opacity="0.9"/>
      <text x="130" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14" fill="#6D4352">📷 ภาพตัวอย่าง: ปิดไฟก่อนออกจากห้อง</text>
    `;
  } else {
    // Negative test case: playing video game on phone
    inner = `
      <rect width="600" height="400" fill="#2A2438"/>
      <rect x="120" y="85" width="360" height="230" rx="28" fill="#181424" stroke="#6B5B95" stroke-width="6"/>
      <rect x="148" y="105" width="304" height="190" rx="14" fill="#3C2D63"/>
      <circle cx="230" cy="200" r="34" fill="#FF6B9D" opacity="0.8"/>
      <polygon points="330,165 390,200 330,235" fill="#64DFDF"/>
      <text x="300" y="148" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="22" fill="#FFE066">GAME OVER / PLAY</text>
      <text x="300" y="272" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#D0C7EA">🎮 หน้าจอเกมมือถือ (ไม่ใช่ภาพทำความดี)</text>
      <rect x="18" y="18" width="255" height="34" rx="17" fill="#FFE5EC"/>
      <text x="145" y="40" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="13" fill="#B5385A">⚠️ ภาพทดสอบ: ไม่ตรงภารกิจความดี</text>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">${inner}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
