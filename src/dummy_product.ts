import type { Product } from "./types/product.js";

const adjectives = ["Premium", "Wireless", "Ergonomic", "Smart", "Compact", "Durable", "High-Performance", "Eco-friendly", "Luxury", "Budget"];
const categories = ["Headphones", "Smartphone", "Laptop", "Watch", "Camera", "Speaker", "Tablet", "Monitor", "Keyboard", "Mouse"];
const features = ["Noise Cancellation", "Long Battery Life", "Water Resistant", "4K Resolution", "Bluetooth 5.0", "Fast Charging", "AI Integration", "Touch Screen", "Voice Control", "Lightweight"];

function generateRandomEmbedding(dim: number): number[] {
  return Array.from({ length: dim }, () => Math.random() * 0.2 - 0.1);
}

function generateDummyProducts(count: number): Product[] {
  const products: Product[] = [];
  for (let i = 0; i < count; i++) {
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const cat = categories[Math.floor(Math.random() * categories.length)];
    const feat = features[Math.floor(Math.random() * features.length)];
    
    const title = `${adj} ${cat} ${i + 1}`;
    const description = `This ${adj?.toLowerCase()} ${cat ?.toLowerCase()} features ${feat?.toLowerCase()}. Perfect for daily use.`;
    const price = parseFloat((Math.random() * 500 + 20).toFixed(2));
    const rating = parseFloat((Math.random() * 2 + 3).toFixed(1)); // 3.0 to 5.0

    products.push({
      id: `prod_${(i + 1).toString().padStart(3, "0")}`,
      title,
      description,
      price,
      rating,
      inStock: Math.random() > 0.1,
    });
  }
  return products;
}

export const dummyProducts: Product[] = generateDummyProducts(100);

// Generate embeddings for all products
export const dummyEmbeddings: number[][] = dummyProducts.map(() => generateRandomEmbedding(20));

// Keep single export for backward compatibility if needed, or just point to the first one
export const dummyProduct = dummyProducts[0]!;
export const dummyProductString = `Title: ${dummyProduct.title}\nDescription: ${dummyProduct.description}\nPrice: $${dummyProduct.price}\nRating: ${dummyProduct.rating}`;
export const dummyEmbedding = dummyEmbeddings[0];
