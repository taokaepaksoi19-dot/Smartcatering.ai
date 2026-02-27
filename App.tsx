/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { GoogleGenAI, Type } from "@google/genai";

import { recommendedSets, products } from './constants';
import { SnackSet, Product, CartItem, Category, AgeGroup, ActivityType, OrderDetails, Address } from './types';

interface RecommendedSetCardProps {
  set: SnackSet;
  isAIRecommended?: boolean;
  onSelectSet?: (items: Product[], quantity: number) => void;
}

function RecommendedSetCard({ set, isAIRecommended, onSelectSet }: RecommendedSetCardProps) {
  const [quantity, setQuantity] = useState<number>(20);

  const handleSelectSet = () => {
    if (onSelectSet) {
      onSelectSet(set.items, quantity);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-between transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
      <div>
        <h3 className="text-xl font-semibold text-secondary mb-2">{set.name}</h3>
        {set.description && <p className="text-gray-600 text-sm mb-4">{set.description}</p>}
        <ul className="list-disc list-inside text-gray-700 mb-4">
          {set.items.map((item, index) => (
            <li key={index} className="flex justify-between items-center text-sm">
              <span>{item.name}</span>
              <span className="font-medium text-gray-800">{item.price} บาท</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-primary">{set.price} บาท/เซต</span>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setQuantity(prev => Math.max(20, prev - 1))}
              className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
            >
              -
            </button>
            <span className="font-semibold text-lg w-8 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(prev => prev + 1)}
              className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
            >
              +
            </button>
          </div>
        </div>
        <button
          onClick={handleSelectSet}
          className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition-colors duration-200"
        >
          {isAIRecommended ? 'เลือกเซตนี้' : 'สั่งเลย'}
        </button>
      </div>
    </div>
  );
}

function HomePage({ onSelectSet }: { onSelectSet: (items: Product[], quantity: number) => void }) {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center text-primary mb-8">เซตแนะนำสำหรับคุณ</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendedSets.map((set: SnackSet) => (
          <RecommendedSetCard key={set.id} set={set} onSelectSet={onSelectSet} />
        ))}
      </div>
    </div>
  );
}

function DIYMenuPage({ onSelectSet }: { onSelectSet: (items: Product[], quantity: number) => void }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [setQuantity, setSetQuantity] = useState<number>(20);

  const addToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevItems, { product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.product.id === productId);
      if (existingItem && existingItem.quantity > 1) {
        return prevItems.map((item) =>
          item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      } else {
        return prevItems.filter((item) => item.product.id !== productId);
      }
    });
  };

  const calculateSetPrice = () => {
    return cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const totalItemsInCart = cartItems.reduce((total, item) => total + item.quantity, 0);

  const isSetValid = totalItemsInCart >= 2 && calculateSetPrice() >= 30;
  const isQuantityValid = setQuantity >= 20;
  const canProceed = isSetValid && isQuantityValid;

  const handleProceed = () => {
    if (!isSetValid) {
      alert("กรุณาเลือกสินค้าอย่างน้อย 2 รายการ และมูลค่าอย่างน้อย 30 บาท");
      return;
    }
    if (!isQuantityValid) {
      alert("กรุณาระบุจำนวนเซตอย่างน้อย 20 เซต");
      return;
    }
    const diyItems = cartItems.map(item => ({ ...item.product, quantity: item.quantity }));
    onSelectSet(diyItems, setQuantity);
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center text-primary mb-8">สร้างเซต Snack Box ของคุณเอง</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Product Categories */}
        <div className="lg:col-span-2">
          {Object.values(Category).map((category) => (
            <div key={category} className="mb-8">
              <h3 className="text-2xl font-semibold text-secondary mb-4 border-b-2 border-secondary pb-2">{category}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products
                  .filter((product) => product.category === category)
                  .map((product) => (
                    <ProductCard key={product.id} product={product} addToCart={addToCart} removeFromCart={removeFromCart} cartItems={cartItems} />
                  ))}
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="lg:col-span-1 bg-white rounded-2xl shadow-md p-6 sticky top-4">
          <h3 className="text-2xl font-semibold text-primary mb-4">ตะกร้าสินค้า</h3>
          {
            cartItems.length === 0 ? (
              <p className="text-gray-600">ยังไม่มีสินค้าในตะกร้า</p>
            ) : (
              <ul className="space-y-3 mb-4">
                {cartItems.map((item) => (
                  <li key={item.product.id} className="flex justify-between items-center">
                    <span>{item.product.name} ({item.quantity})</span>
                    <span className="font-semibold">{item.product.price * item.quantity} บาท</span>
                  </li>
                ))}
              </ul>
            )
          }
          <div className="border-t border-gray-200 pt-4 mt-4">
            <div className="flex justify-between items-center text-xl font-bold text-primary mb-2">
              <span>ราคารวมต่อเซต:</span>
              <span>{calculateSetPrice()} บาท</span>
            </div>
            <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
              <span>จำนวนสินค้าทั้งหมด:</span>
              <span>{totalItemsInCart} ชิ้น</span>
            </div>
            <div className="mb-4">
              <label htmlFor="setQuantity" className="block text-gray-700 font-medium mb-2">จำนวนเซตขั้นต่ำ (20 เซต)</label>
              <input
                type="number"
                id="setQuantity"
                min="20"
                value={setQuantity}
                onChange={(e) => setSetQuantity(Math.max(20, parseInt(e.target.value)))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              />
            </div>
            <button
              onClick={handleProceed}
              className={`w-full px-6 py-3 rounded-full font-semibold transition-colors duration-200\n                bg-secondary text-white hover:bg-opacity-90`}
            >
              ดำเนินการต่อ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  cartItems: CartItem[];
}

function ProductCard({ product, addToCart, removeFromCart, cartItems }: ProductCardProps) {
  const itemInCart = cartItems.find((item) => item.product.id === product.id);
  const quantity = itemInCart ? itemInCart.quantity : 0;

  return (
    <div className="bg-gray-50 rounded-xl shadow-sm p-4 flex justify-between items-center transform transition-transform duration-200 hover:scale-[1.02] hover:shadow-md relative"> 
      {product.bestSeller && (
        <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">ขายดี</div>
      )}
      <div>
        <h4 className="text-lg font-medium text-gray-800">{product.name}</h4>
        <p className="text-primary font-bold">{product.price} บาท</p>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => removeFromCart(product.id)}
          disabled={quantity === 0}
          className={`p-2 rounded-full ${quantity > 0 ? 'bg-red-100 text-red-600 hover:bg-red-200' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
        >
          -
        </button>
        <span className="font-semibold text-lg w-6 text-center">{quantity}</span>
        <button
          onClick={() => addToCart(product)}
          className="p-2 rounded-full bg-green-100 text-green-600 hover:bg-green-200"
        >
          +
        </button>
      </div>
    </div>
  );
}

function AIRecommendationPage({ onSelectSet }: { onSelectSet: (items: Product[], quantity: number) => void }) {
  const [quantity, setQuantity] = useState<number>(20);
  const [budget, setBudget] = useState<number>(50);
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(AgeGroup.ADULT);
  const [activityType, setActivityType] = useState<ActivityType>(ActivityType.MEETING);
  const [recommendedSets, setRecommendedSets] = useState<SnackSet[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const generateRecommendations = async () => {
    setLoading(true);
    setError(null);
    setRecommendedSets([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `\n        คุณเป็นผู้ช่วยสร้างเซต Snack Box สำหรับ Smart Catering โดย 7-Eleven\n        สร้างเซต Snack Box จำนวน 3 เซต โดยมีเงื่อนไขดังนี้:\n        - แต่ละเซตต้องมี น้ำ + อาหาร หรือ น้ำ + ขนม หรือ น้ำ + อาหาร + ขนม\n        - ห้ามมีเซตที่เป็น น้ำ + น้ำ เท่านั้น\n        - ราคาต่อ 1 เซตต้องใกล้เคียงกับงบที่กำหนด\n        - ใช้สินค้าจากรายการต่อไปนี้เท่านั้น: ${JSON.stringify(products)}\n\n        ข้อมูลสำหรับสร้างเซต:\n        - จำนวนเซตที่ต้องการ: ${quantity} เซต\n        - งบประมาณต่อกล่อง: ${budget} บาท\n        - กลุ่มอายุ: ${ageGroup}\n        - กิจกรรม: ${activityType}\n\n        ตอบกลับเป็น JSON array ของ SnackSet[] โดยแต่ละ SnackSet มี id, name, items (array of Product), และ price\n        โดย price ต้องคำนวณถูกต้องตามราคาสินค้าใน items\n      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview", // Using a more capable model for reasoning
        contents: [{ parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                items: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      name: { type: Type.STRING },
                      price: { type: Type.NUMBER },
                      category: { type: Type.STRING },
                    },
                  },
                },
                price: { type: Type.NUMBER },
              },
            },
          },
        },
      });

      const result = JSON.parse(response.text);
      setRecommendedSets(result);
    } catch (err) {
      console.error("Error generating AI recommendations:", err);
      setError("ไม่สามารถสร้างเซตแนะนำได้ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center text-primary mb-8">AI แนะนำเซต Snack Box</h2>

      <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label htmlFor="quantity" className="block text-gray-700 font-medium mb-2">จำนวนเซต (20-200)</label>
            <input
              type="number"
              id="quantity"
              min="20"
              max="200"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(20, Math.min(200, parseInt(e.target.value))))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>
          <div>
            <label htmlFor="budget" className="block text-gray-700 font-medium mb-2">งบประมาณต่อกล่อง (บาท)</label>
            <input
              type="number"
              id="budget"
              min="30"
              value={budget}
              onChange={(e) => setBudget(Math.max(30, parseInt(e.target.value)))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>
          <div>
            <label htmlFor="ageGroup" className="block text-gray-700 font-medium mb-2">กลุ่มอายุ</label>
            <select
              id="ageGroup"
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value as AgeGroup)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            >
              {Object.values(AgeGroup).map((group) => (
                <option key={group} value={group}>{group}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="activityType" className="block text-gray-700 font-medium mb-2">กิจกรรม</label>
            <select
              id="activityType"
              value={activityType}
              onChange={(e) => setActivityType(e.target.value as ActivityType)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            >
              {Object.values(ActivityType).map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>
        <button
          onClick={generateRecommendations}
          disabled={loading}
          className={`w-full px-6 py-3 rounded-full font-semibold transition-colors duration-200\n            ${loading ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-primary text-white hover:bg-opacity-90'}`}
        >
          {loading ? 'กำลังสร้างเซต...' : 'สร้างเซตแนะนำ'}
        </button>
      </div>

      {error && <p className="text-red-500 text-center mb-4">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendedSets.map((set) => (
          <RecommendedSetCard key={set.id} set={set} isAIRecommended={true} onSelectSet={onSelectSet} />
        ))}
      </div>
    </div>
  );
}

interface OrderSummaryPageProps {
  onConfirmOrder: (orderDetails: OrderDetails) => void;
}

function OrderSummaryPage({ onConfirmOrder }: OrderSummaryPageProps) {
  const location = useLocation();
  const cart: CartItem[] = location.state?.cart || [];
  const initialQuantity: number = location.state?.quantity || 20;
  const [quantity, setQuantity] = useState<number>(initialQuantity);

  const calculateSetPrice = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const setPrice = calculateSetPrice();
  const totalPrice = setPrice * quantity;
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState<Address>({
    houseNumber: '',
    alley: '',
    village: '',
    district: '',
    subDistrict: '',
    province: '',
    zipCode: '',
  });
  const [note, setNote] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (cart.length === 0 || setPrice === 0 || quantity === 0) {
      navigate('/');
    }
  }, [cart, setPrice, quantity, navigate]);

  if (cart.length === 0 || setPrice === 0 || quantity === 0) {
    return (
      <div className="text-center p-8">
        <p className="text-xl text-gray-700 mb-4">กรุณาเลือกสินค้าก่อนดำเนินการต่อ</p>
        <Link to="/" className="bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-colors duration-200">
          กลับหน้าหลัก
        </Link>
      </div>
    );
  }

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!name) errors.name = 'กรุณากรอกชื่อ';
    if (!email || !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) errors.email = 'กรุณากรอกอีเมลที่ถูกต้อง';
    if (!phone || !/^\d{10}$/.test(phone)) errors.phone = 'กรุณากรอกเบอร์โทรศัพท์ 10 หลัก';
    if (!address.houseNumber) errors.houseNumber = 'กรุณากรอกบ้านเลขที่';
    if (!address.district) errors.district = 'กรุณากรอกเขต';
    if (!address.subDistrict) errors.subDistrict = 'กรุณากรอกแขวง';
    if (!address.province) errors.province = 'กรุณากรอกจังหวัด';
    if (!address.zipCode || !/^\d{5}$/.test(address.zipCode)) errors.zipCode = 'กรุณากรอกรหัสไปรษณีย์ 5 หลัก';

    // Validate delivery date and time
    if (!deliveryDate) errors.deliveryDate = 'กรุณาเลือกวันที่จัดส่ง';
    if (!deliveryTime) errors.deliveryTime = 'กรุณาเลือกเวลาจัดส่ง';

    if (deliveryDate && deliveryTime) {
      const deliveryDateTime = new Date(`${deliveryDate}T${deliveryTime}:00`);
      const minOrderDateTime = new Date();
      minOrderDateTime.setHours(minOrderDateTime.getHours() + 36);

      if (deliveryDateTime < minOrderDateTime) {
        errors.deliveryDate = 'ต้องสั่งล่วงหน้าอย่างน้อย 36 ชั่วโมง';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      const orderItemsString = JSON.stringify(cart.map(item => ({ id: item.product.id, name: item.product.name, price: item.product.price, quantity: item.quantity })));

      const orderDetails: OrderDetails = {
        orderItems: orderItemsString,
        setPrice: setPrice,
        quantity: quantity,
        totalPrice: totalPrice,
        name,
        email,
        phone,
        address: `${address.houseNumber} ${address.alley} ${address.village} ${address.subDistrict} ${address.district} ${address.province} ${address.zipCode}`.trim(),
        note,
        deliveryDate,
        deliveryTime,
        datetime: new Date().toISOString(),
      };
      onConfirmOrder(orderDetails);
    }
  };

  const renderFieldError = (field: string) => {
    return formErrors[field] ? <p className="text-red-500 text-sm mt-1">{formErrors[field]}</p> : null;
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center text-primary mb-8">สรุปคำสั่งซื้อ</h2>

      <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
        <h3 className="text-2xl font-semibold text-secondary mb-4">เซตที่คุณเลือก</h3>
        <ul className="list-disc list-inside text-gray-700 mb-4">
          {cart.map((item: CartItem, index: number) => (
            <li key={index} className="flex justify-between items-center text-sm">
              <span>{item.product.name} ({item.quantity})</span>
              <span className="font-medium text-gray-800">{item.product.price * item.quantity} บาท</span>
            </li>
          ))}
        </ul>
        <div className="border-t border-gray-200 pt-4 mt-4">
          <div className="flex justify-between items-center text-xl font-bold text-primary mb-2">
            <span>ราคาต่อเซต:</span>
            <span>{setPrice} บาท</span>
          </div>
          <div className="flex justify-between items-center text-xl font-bold text-primary mb-2">
            <span>จำนวนเซต:</span>
            <input
              type="number"
              id="summaryQuantity"
              min="20"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(20, parseInt(e.target.value)))} // Ensure quantity is at least 20
              className="w-24 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary text-right"
            />
          </div>
          <div className="flex justify-between items-center text-2xl font-bold text-secondary mb-2">
            <span>ราคารวมทั้งหมด:</span>
            <span>{totalPrice} บาท</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-2xl font-semibold text-primary mb-4">ข้อมูลการจัดส่ง</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-gray-700 font-medium mb-2">ชื่อ</label>
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg" />
            {renderFieldError('name')}
          </div>
          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">อีเมล</label>
            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg" />
            {renderFieldError('email')}
          </div>
          <div>
            <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">เบอร์โทร</label>
            <input type="tel" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg" />
            {renderFieldError('phone')}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="houseNumber" className="block text-gray-700 font-medium mb-2">บ้านเลขที่</label>
              <input type="text" id="houseNumber" value={address.houseNumber} onChange={(e) => setAddress({ ...address, houseNumber: e.target.value })} className="w-full p-3 border border-gray-300 rounded-lg" />
              {renderFieldError('houseNumber')}
            </div>
            <div>
              <label htmlFor="alley" className="block text-gray-700 font-medium mb-2">ซอย</label>
              <input type="text" id="alley" value={address.alley} onChange={(e) => setAddress({ ...address, alley: e.target.value })} className="w-full p-3 border border-gray-300 rounded-lg" />
            </div>
            <div>
              <label htmlFor="village" className="block text-gray-700 font-medium mb-2">หมู่</label>
              <input type="text" id="village" value={address.village} onChange={(e) => setAddress({ ...address, village: e.target.value })} className="w-full p-3 border border-gray-300 rounded-lg" />
            </div>
            <div>
              <label htmlFor="subDistrict" className="block text-gray-700 font-medium mb-2">แขวง</label>
              <input type="text" id="subDistrict" value={address.subDistrict} onChange={(e) => setAddress({ ...address, subDistrict: e.target.value })} className="w-full p-3 border border-gray-300 rounded-lg" />
              {renderFieldError('subDistrict')}
            </div>
            <div>
              <label htmlFor="district" className="block text-gray-700 font-medium mb-2">เขต</label>
              <input type="text" id="district" value={address.district} onChange={(e) => setAddress({ ...address, district: e.target.value })} className="w-full p-3 border border-gray-300 rounded-lg" />
              {renderFieldError('district')}
            </div>
            <div>
              <label htmlFor="province" className="block text-gray-700 font-medium mb-2">จังหวัด</label>
              <input type="text" id="province" value={address.province} onChange={(e) => setAddress({ ...address, province: e.target.value })} className="w-full p-3 border border-gray-300 rounded-lg" />
              {renderFieldError('province')}
            </div>
            <div>
              <label htmlFor="zipCode" className="block text-gray-700 font-medium mb-2">รหัสไปรษณีย์</label>
              <input type="text" id="zipCode" value={address.zipCode} onChange={(e) => setAddress({ ...address, zipCode: e.target.value })} className="w-full p-3 border border-gray-300 rounded-lg" />
              {renderFieldError('zipCode')}
            </div>
          </div>
          <div>
            <label htmlFor="note" className="block text-gray-700 font-medium mb-2">หมายเหตุ (ถ้ามี)</label>
            <textarea id="note" value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="w-full p-3 border border-gray-300 rounded-lg"></textarea>
          </div>
          <div>
            <label htmlFor="deliveryDate" className="block text-gray-700 font-medium mb-2">วันที่ต้องการจัดส่ง (ล่วงหน้าอย่างน้อย 36 ชั่วโมง)</label>
            <input type="date" id="deliveryDate" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg" />
            {renderFieldError('deliveryDate')}
          </div>
          <div>
            <label htmlFor="deliveryTime" className="block text-gray-700 font-medium mb-2">เวลาที่ต้องการจัดส่ง</label>
            <input type="time" id="deliveryTime" value={deliveryTime} onChange={(e) => setDeliveryTime(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg" />
            {renderFieldError('deliveryTime')}
          </div>
          <p className="text-sm text-gray-600 italic mt-4">
            *ชำระเงินปลายทาง และจะมีพนักงานติดต่อกลับเพื่อยืนยันออเดอร์
          </p>
          <button
            type="submit"
            className="w-full bg-secondary text-white px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-colors duration-200"
          >
            ยืนยันออเดอร์
          </button>
        </form>
      </div>
    </div>
  );
}

function SuccessPage() { return <div className="p-4 text-center">สั่งซื้อสำเร็จ!</div>; }

import { useLocation } from 'react-router-dom';

function MainAppContent() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [quantity, setQuantity] = useState<number>(20); // Default quantity
  const navigate = useNavigate();



  const handleSelectSet = (items: Product[], selectedQuantity: number = 20) => {
    if (!items || items.length === 0) {
      alert("กรุณาเลือกสินค้า");
      return;
    }
    const newCartItems: CartItem[] = items.map(item => ({ product: item, quantity: (item as any).quantity || 1 }));
    setCart(newCartItems);
    setQuantity(selectedQuantity);
    console.log('Cart (passed to handleSelectSet):', newCartItems);
    console.log('Quantity (passed to handleSelectSet):', selectedQuantity);
    navigate('/summary', { state: { cart: newCartItems, quantity: selectedQuantity } });
  };

  const handleConfirmOrder = async (orderDetails: OrderDetails) => {
    try {
      await fetch('https://script.google.com/macros/s/AKfycbz0ORF3Zgh0c8repJJNMZfrc3FZOIMwyu5ll3mntDbPf_sQ5oh7kBs_e1tnnski7NRf6Q/exec', {
        method: 'POST',
        mode: 'no-cors', // Important for handling CORS with Google Apps Script
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderDetails),
      });

      // As we are using no-cors, we can't check response.ok. We'll assume success and navigate.
      setCart([]);
      setQuantity(20);
      navigate('/success');
    } catch (error) {
      alert('เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ตและลองใหม่อีกครั้ง');
      console.error('Network error:', error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="bg-primary text-white p-4 shadow-md">
        <nav className="container mx-auto flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold">Smart Catering</Link>
          <div className="space-x-4">
            <Link to="/diy" className="hover:underline">สร้างเซตเอง</Link>
            <Link to="/ai" className="hover:underline">AI แนะนำ</Link>
          </div>
        </nav>
      </header>

      <main className="flex-grow container mx-auto p-4">
        <Routes>
          <Route path="/" element={<HomePage onSelectSet={handleSelectSet} />} />
          <Route path="/diy" element={<DIYMenuPage onSelectSet={handleSelectSet} />} />
          <Route path="/ai" element={<AIRecommendationPage onSelectSet={handleSelectSet} />} />
          <Route
            path="/summary"
            element={
              <OrderSummaryPage
                onConfirmOrder={handleConfirmOrder}
              />
            }
          />
          <Route path="/success" element={<SuccessPage />} />
        </Routes>
      </main>

      <footer className="bg-gray-800 text-white p-4 text-center text-sm">
        &copy; 2026 Smart Catering – Snack Box by 7-Eleven
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <MainAppContent />
    </Router>
  );
}
