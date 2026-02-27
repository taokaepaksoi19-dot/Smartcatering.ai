import { Category, Product, SnackSet } from './types';

export const products: Product[] = [
// bakery
{ id: "b1", name: "กล้วยหอมทอง", price: 9, category: Category.BAKERY },
{ id: "b2", name: "ขนมปังไส้หมูหยองมายองเนส", price: 22, category: Category.BAKERY },
{ id: "b3", name: "ขนมปังไก่หยองน้ำสลัด", price: 18, category: Category.BAKERY },
{ id: "b4", name: "พายไส้สับปะรด", price: 22, category: Category.BAKERY },
{ id: "b5", name: "ขนมปังแพไส้ครีม", price: 17, category: Category.BAKERY },
{ id: "b6", name: "คัพเค้กกล้วยหอม", price: 12, category: Category.BAKERY, bestSeller: true },
{ id: "b7", name: "เค้กโรลรสส้ม", price: 12, category: Category.BAKERY },
{ id: "b8", name: "ขนมปังลูกเกด", price: 20, category: Category.BAKERY },
{ id: "b9", name: "คุกกี้ดิวเบอร์รี่", price: 12, category: Category.BAKERY, bestSeller: true },
{ id: "b10", name: "โอริโอ", price: 8, category: Category.BAKERY, bestSeller: true },

// rice
{ id: "r1", name: "ข้าวผัดหมู", price: 35, category: Category.RICE, bestSeller: true },
{ id: "r2", name: "ข้าวกะเพราไก่", price: 39, category: Category.RICE, bestSeller: true },
{ id: "r3", name: "ข้าวหมูกระเทียม", price: 35, category: Category.RICE },
{ id: "r4", name: "ข้าวมันไก่", price: 40, category: Category.RICE, bestSeller: true },
{ id: "r5", name: "ข้าวผัดกุ้ง", price: 42, category: Category.RICE },
{ id: "r6", name: "ข้าวผัดปู", price: 42, category: Category.RICE },
{ id: "r7", name: "โจ๊กหมูสับ", price: 35, category: Category.RICE },
{ id: "r8", name: "ข้าวไข่เจียว", price: 35, category: Category.RICE },
{ id: "r9", name: "ข้าวไก่เกาหลี", price: 49, category: Category.RICE },
{ id: "r10", name: "ข้าวต้มปลา", price: 45, category: Category.RICE },

// drink
{ id: "d1", name: "แลคตาซอย", price: 12, category: Category.DRINK, bestSeller: true },
{ id: "d2", name: "ไวตามิลค์", price: 12, category: Category.DRINK },
{ id: "d3", name: "นมไมโล", price: 9, category: Category.DRINK },
{ id: "d4", name: "โอวัลตินหวานน้อย", price: 13, category: Category.DRINK },
{ id: "d5", name: "ดีมอลต์", price: 6, category: Category.DRINK },
{ id: "d6", name: "นมไทยเดนมาร์ก", price: 14, category: Category.DRINK },
{ id: "d7", name: "นมเปรี้ยว", price: 10, category: Category.DRINK },
{ id: "d8", name: "น้ำดื่ม", price: 5, category: Category.DRINK, bestSeller: true },
{ id: "d9", name: "น้ำแร่", price: 7, category: Category.DRINK },
{ id: "d10", name: "น้ำผลไม้", price: 18, category: Category.DRINK }
];

export const recommendedSets: SnackSet[] = [
  {
    id: 'rec001',
    name: 'มื้อกลางวันเร่งด่วน',
    items: [
      products.find(p => p.name === 'ข้าวกะเพราไก่')!,
      products.find(p => p.name === 'โอวัลตินหวานน้อย')!,
    ],
    price: 52,
  },
  {
    id: 'rec002',
    name: 'เซตเด็ก',
    items: [
      products.find(p => p.name === 'คัพเค้กกล้วยหอม')!,
      products.find(p => p.name === 'คุกกี้ดิวเบอร์รี่')!,
      products.find(p => p.name === 'ดีมอลต์')!,
    ],
    price: 30,
  },
  {
    id: 'rec003',
    name: 'Tourist Grab & Go',
    items: [
      products.find(p => p.name === 'พายไส้สับปะรด')!,
      products.find(p => p.name === 'กล้วยหอมทอง')!,
      products.find(p => p.name === 'นมไมโล')!,
    ],
    price: 40,
  },
  {
    id: 'rec004',
    name: 'เบรกประชุม',
    items: [
      products.find(p => p.name === 'ขนมปังไส้หมูหยองมายองเนส')!,
      products.find(p => p.name === 'แลคตาซอย')!,
    ],
    price: 34,
  },
  {
    id: 'rec005',
    name: 'อิ่มคุ้มอยู่ท้อง',
    items: [
      products.find(p => p.name === 'ข้าวต้มปลา')!,
      products.find(p => p.name === 'น้ำดื่ม')!,
    ],
    price: 50,
  },
];
