import { LedgerEntry, Product } from '../types';

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBjlvprIuUVf7KjR455wzDWkybaTVe57Z_o0EYpvtxu1LURcGuS9TzWFLzzbtr_keUlbCazwHd0lZxcUftqGh7sDXm7dJs1fTszzSMjBOB8AT76wWCKRsI56av6USSIQejF1xKCg11gs8iCck-u-m287wU3eE_uwxhSEwsQobgf9Gqtm2VSySm4-JnEdaMy0MRBIGHP0GQFuLQQxbzJKZJqXDAxm5vpnebeBI6GX0nY1c9z1m1qmZC2Oa6z';

export const PRICE_SHEET_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCSB5Rhlu-6j0Llv_OBERpvtOGE0RSqDysIK5kutOItqphhCDLv0sYmYfbwV6l5uiGDQIn0TLzNQw-d7Y8y0HBo6jvjsTgLI1d4psG09bALsxpklutZHH27qdnYjM8Gcldeodrg61cNM7FQaxWkcVRWkiZGRSI2T5GNe3E6-Qldr8mUmz3YwQXBRp8gDQpgvYe9-2JxBK2b45lN5dDzuTjJFlsY57SIu1y4MVOhJ_oRQw21xR_tJC66M98';

export const PRODUCTS: Product[] = [
  {
    id: 'thigh-5kg',
    code: '01',
    name: {
      th: 'T-สะโพก 5KG/ถุง',
      en: 'T-Chicken Thigh (5KG/Bag)',
      mm: 'T-ကြက်ပေါင်ရင်း (5KG/အိတ်)',
    },
    category: 'fresh',
    pricePerKg: 93,
    unitPack: { th: '5 KG/ถุง', en: '5 KG/Bag', mm: '5 KG/အိတ်' },
    specs: {
      th: 'โปรตีน 18 กรัม / 100 กรัม • Unsize',
      en: 'Protein 18g / 100g • Unsize',
      mm: 'ပရိုတင်း 18g / 100g • Unsize',
    },
    badge: { th: '5 KG/ถุง', en: '5 KG/Bag', mm: '5 KG/အိတ်' },
    badgeTone: 'secondary',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDwqWDhIeBUeZ1v00VJqp4p2zaV3okZMzNs6s4cDH12W_Ga0mD_qAKsK3Ln6tt7o11xvBJTjw4J6qIBNxInws8e1FrBLp93K9-b5GOUWOLwtNvLxjqaGYtHSTysPM8CX9UWGNdOX3CXsYRG2M9dhsotO301CBR8bwyhcZMTGRfkWod9XqyYRow5dJRO7ksg5IZmU3IRIjDEEhA1IO47qOrYYUMpLG-eg4fr7hVdajlOERpKT8ZnOPOQS9ov',
    featured: true,
  },
  {
    id: 'leg-quarter-m',
    code: '03',
    name: {
      th: 'T-น่องติดสะโพกคัดไซส์ (M)',
      en: 'T-Leg Quarter Size M (5KG/Bag)',
      mm: 'T-ကြက်ပေါင်တစ်ခြမ်း Size M',
    },
    category: 'fresh',
    pricePerKg: 90,
    unitPack: { th: '5 KG/ถุง', en: '5 KG/Bag', mm: '5 KG/အိတ်' },
    specs: {
      th: 'โปรตีน 19 กรัม • 200-450 g/pcs',
      en: 'Protein 19g • 200-450 g/pcs',
      mm: 'ပရိုတင်း 19g • 200-450 g/pcs',
    },
    badge: { th: '5 KG/ถุง', en: '5 KG/Bag', mm: '5 KG/အိတ်' },
    badgeTone: 'secondary',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD5Hzagh6sQhMq1ypxhbgLjj-satSo58V8wmHCuz8ms40Y2KzMdL6m4WugLpfcgFKEbYCGd9UZCtPR8kowf4kWjfCu5fnlazhV1_ozQNBjmVPaTlUs9coOu_cqteCQFxOi_0_31VWdrU_z2rKJy7qxWGnp12xlKQ2ODn9thENatNizFYrCP8iqXoIWq7fZrf33-cb6Bi2adq5itT0wt6sdZrLCWdvrI3od5d2-gpTJPh9v7wrv9l9-qGNRK',
    featured: true,
  },
  {
    id: 'ksk-skewer',
    code: 'KSK-01',
    name: {
      th: 'ไก่ย่างเขาสวนกวาง (หมักหนีบไม้)',
      en: 'Khao Suan Kwang Chicken (Skewered)',
      mm: 'ခေါင်ဆွန်ကွမ် ကြက်ကင် (တုတ်ထိုး)',
    },
    category: 'marinated',
    pricePerKg: 110,
    unitPack: { th: '5 ตัว/แพ็ค', en: '5 Birds/Pack', mm: '၅ ကောင်/ထုပ်' },
    specs: {
      th: 'ไซส์ 6-7-8-9 • บรรจุ 5 ตัว/แพ็ค',
      en: 'Size 6-7-8-9 • 5 Birds/Pack',
      mm: 'ဆိုဒ် 6-7-8-9 • ၅ ကောင်/ထုပ်',
    },
    badge: { th: 'ขายดี', en: 'Best Seller', mm: 'အရောင်းရဆုံး' },
    badgeTone: 'primary',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCls1D0xPoGwnADlXK2Tx8Jdb7qFGujmEGI70YErTOt7G5flriAAqlNcJKJwcKW-AKuxD9B5pA-RSTjO8U37aDwIJI8b0G9bt6QT1yo9JIu_cFnrNz0h2g9Jcwr7RiWUYT8us8SMaIA824ib4LfQ6p00XdHf7S65BiqjEIacsUxV8eleuaYveSjtVlsI8TevIRMJz9jRNroHCIyCi_-WmM6BullPROv-FsI6_v89ivizCGPqVTPGw1SV9s',
    featured: true,
  },
  {
    id: 'ksk-unskewered',
    code: 'KSK-02',
    name: {
      th: 'ไก่ย่างเขาสวนกวาง (หมักไม่หนีบไม้)',
      en: 'Khao Suan Kwang Chicken (Whole Pack)',
      mm: 'ခေါင်ဆွန်ကွမ် ကြက်ကင် (တုတ်မထိုး)',
    },
    category: 'marinated',
    pricePerKg: 120,
    unitPack: { th: '10 ตัว/แพ็ค', en: '10 Birds/Pack', mm: '၁၀ ကောင်/ထုပ်' },
    specs: {
      th: 'ไซส์ 7 • หอมเครื่องเทศ กลมกล่อม',
      en: 'Size 7 • Aromatic Thai Herb Marinade',
      mm: 'ဆိုဒ် 7 • ဟင်းခတ်အမွှေးအကြိုင်စုံ',
    },
    badge: { th: '10 ตัว/แพ็ค', en: '10 Birds/Pack', mm: '၁၀ ကောင်/ထုပ်' },
    badgeTone: 'secondary',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDVef2g63R6WVfOCuFF_Ry-_Wj_IP1zvK6kiKoFSoBZbkM-FAbfPDdntFdfrNmkMBr28y21XyCZZv5OrNRyD369fBDMe2qkgq-FSkLqdgkdwaGp0X9FUGMreaxZRvg-Bcy2_hPPBd_3yWWmNxhysXi-dz-XHxKMFUuP4nnGg6P4x474LgYFCyPJKW8PoW24-gYNcaYHQWRUKEXP2KjQCIQulwPu5BM8DPX9IWsh2vmFns97FQMiNVYZ6xlTF54hDbmC',
    featured: true,
  },
  {
    id: 'breast-skinless',
    code: '02',
    name: {
      th: 'T-เนื้ออกเดี่ยวลอกหนัง 5KG/ถุง',
      en: 'T-Skinless Chicken Breast (5KG/Bag)',
      mm: 'T-အရေခွံမပါ ကြက်ရင်အုံ (5KG/အိတ်)',
    },
    category: 'fresh',
    pricePerKg: 84,
    unitPack: { th: '5 KG/ถุง', en: '5 KG/Bag', mm: '5 KG/အိတ်' },
    specs: {
      th: '02 • โปรตีน 24g',
      en: '02 • Protein 24g',
      mm: '02 • ပရိုတင်း 24g',
    },
    proteinCode: 'Unsize',
    featured: false,
  },
  {
    id: 'mid-wing',
    code: '06',
    name: {
      th: 'T-ปีกกลาง 5KG/ถุง',
      en: 'T-Chicken Mid-Wing (5KG/Bag)',
      mm: 'T-ကြက်တောင်ပံအလယ် (5KG/အိတ်)',
    },
    category: 'fresh',
    pricePerKg: 123,
    unitPack: { th: '5 KG/ถุง', en: '5 KG/Bag', mm: '5 KG/အိတ်' },
    specs: {
      th: '06 • โปรตีน 19g',
      en: '06 • Protein 19g',
      mm: '06 • ပရိုတင်း 19g',
    },
    proteinCode: 'Unsize',
    featured: false,
  },
  {
    id: 'drumstick-5kg',
    code: '07',
    name: {
      th: 'T-น่องไก่บน 5KG/ถุง',
      en: 'T-Chicken Drumstick (5KG/Bag)',
      mm: 'T-ကြက်ပေါင်အောက်ပိုင်း (5KG/အိတ်)',
    },
    category: 'fresh',
    pricePerKg: 88,
    unitPack: { th: '5 KG/ถุง', en: '5 KG/Bag', mm: '5 KG/အိတ်' },
    specs: {
      th: '07 • โปรตีน 19g',
      en: '07 • Protein 19g',
      mm: '07 • ပရိုတင်း 19g',
    },
    proteinCode: 'Unsize',
    featured: false,
  },
  {
    id: 'tenderloin-5kg',
    code: '08',
    name: {
      th: 'T-สันในไก่ 5KG/ถุง',
      en: 'T-Chicken Tenderloin (5KG/Bag)',
      mm: 'T-ကြက်အတွင်းသား (5KG/အိတ်)',
    },
    category: 'fresh',
    pricePerKg: 98,
    unitPack: { th: '5 KG/ถุง', en: '5 KG/Bag', mm: '5 KG/အိတ်' },
    specs: {
      th: '08 • โปรตีน 23g',
      en: '08 • Protein 23g',
      mm: '08 • ပရိုတင်း 23g',
    },
    proteinCode: 'Unsize',
    featured: false,
  },
];

export const INITIAL_CART_ITEMS = [
  {
    productId: 'thigh-5kg',
    name: PRODUCTS[0].name,
    pricePerKg: PRODUCTS[0].pricePerKg,
    kg: 500,
  },
  {
    productId: 'ksk-skewer',
    name: PRODUCTS[2].name,
    pricePerKg: PRODUCTS[2].pricePerKg,
    kg: 350,
  },
];

export const INITIAL_LEDGER_ENTRIES: LedgerEntry[] = [
  {
    id: 'tx-1001',
    date: '2026-12-02',
    type: 'income',
    category: 'ขายไก่สด',
    description: 'คำสั่งซื้อส่งร้านอาหารอีสาน (T-สะโพก 300 กก., T-อกลอกหนัง 150 กก.)',
    counterparty: 'ครัวอีสานรุ่งเรือง',
    weightKg: 450,
    amount: 37665,
  },
  {
    id: 'tx-1002',
    date: '2026-12-02',
    type: 'expense',
    category: 'ขนส่งห้องเย็น',
    description: 'ค่าน้ำมันรถห้องเย็นและค่าทางด่วนสายบางนา-ชลบุรี',
    counterparty: 'ฝ่ายขนส่งไก่นำโชค',
    amount: 4200,
  },
  {
    id: 'tx-1003',
    date: '2026-12-01',
    type: 'income',
    category: 'ขายไก่ย่างเขาสวนกวาง',
    description: 'ไก่ย่างเขาสวนกวาง (หมักหนีบไม้) 250 กก. (ส่วนลด 7%)',
    counterparty: 'ตลาดสดสี่มุมเมือง (เจ้าประจำ)',
    weightKg: 250,
    amount: 25575,
  },
  {
    id: 'tx-1004',
    date: '2026-12-01',
    type: 'expense',
    category: 'วัตถุดิบและเครื่องเทศ',
    description: 'สั่งซื้อกระเทียม พริกไทย รากผักชี และไม้หนีบไผ่ (ล็อตธันวาคม)',
    counterparty: 'สยามเกษตรซัพพลาย',
    amount: 12800,
  },
  {
    id: 'tx-1005',
    date: '2026-11-30',
    type: 'income',
    category: 'ขายไก่สด',
    description: 'T-น่องติดสะโพกคัดไซส์ (M) 200 กก. + T-ปีกกลาง 100 กก.',
    counterparty: 'โรงอาหารนิคมอุตสาหกรรมอมตะ',
    weightKg: 300,
    amount: 28179,
  },
  {
    id: 'tx-1006',
    date: '2026-11-29',
    type: 'expense',
    category: 'บรรจุภัณฑ์และคลังเย็น',
    description: 'ถุงซีลสุญญากาศ 5 KG และค่าไฟฟ้าห้องแช่แข็งประจำสัปดาห์',
    counterparty: 'ไทยแพ็ค โคลด์สโตเรจ',
    amount: 6950,
  },
];

export function getDiscountRate(totalKg: number): number {
  if (totalKg >= 200) return 0.07;
  if (totalKg >= 100) return 0.05;
  return 0;
}

export function formatBaht(value: number): string {
  return (
    '฿' +
    value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}
