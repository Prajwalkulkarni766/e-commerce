import dotenv from "dotenv";
import Product from "./models/Product.js";
import User from "./models/User.js";
import connectDB from "./config/db.js";

dotenv.config();
await connectDB();

const products = [
  {
    name: "Wireless Headphones",
    price: 1999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=60"
  },
  {
    name: "Smart Watch",
    price: 2999,
    image: "https://png.pngtree.com/png-vector/20250422/ourmid/pngtree-smart-watch-white-color-png-image_16057996.png"
  },
  {
    name: "Bluetooth Speaker",
    price: 1499,
    image: "https://image.made-in-china.com/2f0j00LRdozpehbfbK/Box-Bluetooth-Speaker-Promotional-Sound-System-Surround-Machine-Free-Product-Sampling-Bluetooth-Speaker.webp"
  },
  {
    name: "Laptop Stand",
    price: 799,
    image: "https://www.portronics.com/cdn/shop/files/Portronics_My_Buddy_A1_Metal_Tablet_Stand_online_1440x.jpg?v=1752757357"
  },
  {
    name: "USB-C Fast Charger",
    price: 499,
    image: "https://rukminim2.flixcart.com/image/832/832/xif0q/battery-charger/d/a/x/-original-imahexhhnnhqzhze.jpeg?q=70&crop=false"
  },
  {
    name: "Wireless Mouse",
    price: 899,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=60"
  },
  {
    name: "Mechanical Keyboard",
    price: 2499,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=500&q=60"
  },
  {
    name: "Phone Case",
    price: 399,
    image: "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=500&q=60"
  },
  {
    name: "Power Bank 10000mAh",
    price: 1299,
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/power-bank/e/p/b/-original-imahhayutpzwne2u.jpeg?q=70"
  },
  {
    name: "Tablet Stand",
    price: 599,
    image: "https://m.media-amazon.com/images/I/61df2PCVujL._AC_CR0%2C0%2C0%2C0_SX615_SY462_.jpg"
  },
  {
    name: "Webcam HD",
    price: 1799,
    image: "https://m.media-amazon.com/images/I/31wvP5Y4zyL._SY300_SX300_QL70_FMwebp_.jpg"
  },
  {
    name: "Gaming Controller",
    price: 2199,
    image: "https://m.media-amazon.com/images/I/512M9T+QHHL._AC._SR360,460.jpg"
  },
  {
    name: "Portable SSD 1TB",
    price: 5499,
    image: "https://m.media-amazon.com/images/I/71h+cEMaUkL._SY879_.jpg"
  },
  {
    name: "Noise Cancelling Earbuds",
    price: 3299,
    image: "https://m.media-amazon.com/images/I/41A3gnKHsbL._SY300_SX300_QL70_FMwebp_.jpg"
  },
  {
    name: "Smartphone Gimbal",
    price: 2899,
    image: "https://m.media-amazon.com/images/I/31jFd2AjVaL._SY300_SX300_QL70_FMwebp_.jpg"
  },
  {
    name: "Wireless Charging Pad",
    price: 899,
    image: "https://rukminim2.flixcart.com/image/832/832/xif0q/charging-pad/e/f/l/t800-ultra-smartwatch-magnetic-wireless-charger-mobofix-original-imahbwavshugzjzq.jpeg?q=70&crop=false"
  },
  {
    name: "Laptop Sleeve",
    price: 699,
    image: "https://images.dailyobjects.com/marche/product-images/1703/urbane-tech-folio-tan-images/Tan-Urbane-Tech-Folio-VW.png?tr=cm-pad_resize,v-3,w-768,h-613,dpr-2"
  },
  {
    name: "USB Hub 4-Port",
    price: 799,
    image: "https://m.media-amazon.com/images/I/61B4vVPIQiL._AC_UY327_FMwebp_QL65_.jpg"
  },
  {
    name: "Monitor Stand",
    price: 1199,
    image: "https://m.media-amazon.com/images/I/21lKKHhQN3L._SX300_SY300_QL70_FMwebp_.jpg"
  },
  {
    name: "Cable Organizer",
    price: 299,
    image: "https://m.media-amazon.com/images/I/51omCdJ-stL._SX342_SY445_QL70_FMwebp_.jpg"
  },
  {
    name: "Desk Lamp",
    price: 999,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&q=60"
  },
  {
    name: "External Hard Drive 2TB",
    price: 4299,
    image: "https://m.media-amazon.com/images/I/31bIcM4L8OL._SY300_SX300_QL70_FMwebp_.jpg"
  },
  {
    name: "Phone Holder",
    price: 349,
    image: "https://m.media-amazon.com/images/I/51FnbY-cX6L._SX522_.jpg"
  },
  {
    name: "Laptop Cooling Pad",
    price: 1499,
    image: "https://m.media-amazon.com/images/I/41vh7qbCahL._SY300_SX300_QL70_FMwebp_.jpg"
  },
  {
    name: "Smartphone Tripod",
    price: 799,
    image: "https://m.media-amazon.com/images/I/61H1dMNTSnL._SX679_.jpg"
  }
];

const dummyUser = {
  name: "Test User",
  email: "testuser@example.com",
  password: "password123",
};

// ✅ Insert Seed Data
const seedProducts = async () => {
  try {
    await Product.deleteMany();
    await User.deleteMany();
    await Product.insertMany(products);
    await User.create(dummyUser);
    console.log("✅ User, Products Seeded Successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Seeding Failed:", err);
    process.exit(1);
  }
};

seedProducts();
