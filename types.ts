export enum Category {
  BAKERY = "ขนม / เบเกอรี่",
  RICE = "อาหาร / ข้าว",
  DRINK = "เครื่องดื่ม",
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  bestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface SnackSet {
  id: string;
  name: string;
  items: Product[];
  price: number;
  description?: string;
}

export interface OrderDetails {
  orderItems: string; // JSON string of selected items
  setPrice: number;
  quantity: number;
  totalPrice: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  note: string;
  deliveryDate: string;
  deliveryTime: string;
  datetime: string; // ISO string
}

export interface Address {
  houseNumber: string;
  alley: string;
  village: string;
  district: string;
  subDistrict: string;
  province: string;
  zipCode: string;
}

export enum AgeGroup {
  CHILD = "เด็ก",
  TEEN = "วัยรุ่น",
  ADULT = "วัยทำงาน",
  SENIOR = "ผู้สูงอายุ",
}

export enum ActivityType {
  MEETING = "ประชุม",
  SEMINAR = "สัมมนา",
  TOUR = "ทัวร์",
  MERIT = "งานบุญ",
  SCHOOL = "โรงเรียน",
  OTHER = "อื่นๆ",
}
