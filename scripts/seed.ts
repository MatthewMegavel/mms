import mongoose from "mongoose";
import * as dotenv from "dotenv";
import { Product } from "../src/models/Product";
import * as path from "path";

dotenv.config({ path: path.join(__dirname, "../.env.local") });

const MONGODB_URI = process.env.MONGODB_URI;

const products = [
  {
    title: "Worship Essentials Vol. 1",
    description: "Contains 20 high-quality Indian styles specifically made for fast beats and slow worship on PSR-SX models.",
    price: 1499,
    category: "Style",
    fileUrl: "https://example.com/download/worship-essentials-v1.zip",
  },
  {
    title: "Premium Church Organs",
    description: "Rich, expansive organ sounds modeled perfectly for hymns and traditional worship settings.",
    price: 999,
    category: "Tone",
    fileUrl: "https://example.com/download/church-organs.zip",
  },
  {
    title: "Ultimate Indian Percussion Pack",
    description: "High-quality Tabla, Dholak, and Kanjira expansion pack.",
    price: 1999,
    category: "Pack",
    fileUrl: "https://example.com/download/indian-percussion.zip",
  },
  {
    title: "Mastering PSR-SX Series (Course)",
    description: "Comprehensive video course teaching you how to create your own styles and mix sounds effectively.",
    price: 2999,
    category: "Course",
    fileUrl: "https://example.com/download/course-access-link",
  }
];

async function seed() {
  if (!MONGODB_URI) {
    console.error("Please define MONGODB_URI in .env.local");
    process.exit(1);
  }

  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB.");

  for (const p of products) {
    const existing = await Product.findOne({ title: p.title });
    if (!existing) {
      await Product.create(p);
      console.log(`Created product: ${p.title}`);
    } else {
      console.log(`Product already exists: ${p.title}`);
    }
  }

  console.log("Database seeded successfully.");
  process.exit(0);
}

seed();
