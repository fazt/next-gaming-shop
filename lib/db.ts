import { Product, User } from '@/types';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialize files if they don't exist
if (!fs.existsSync(PRODUCTS_FILE)) {
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify([]));
}

if (!fs.existsSync(USERS_FILE)) {
  const defaultUsers: User[] = [
    { username: 'admin', password: 'admin123', isAdmin: true }
  ];
  fs.writeFileSync(USERS_FILE, JSON.stringify(defaultUsers));
}

// Product operations
export function getProducts(): Product[] {
  const data = fs.readFileSync(PRODUCTS_FILE, 'utf-8');
  return JSON.parse(data);
}

export function getProductById(id: string): Product | undefined {
  const products = getProducts();
  return products.find(p => p.id === id);
}

export function createProduct(product: Omit<Product, 'id' | 'createdAt'>): Product {
  const products = getProducts();
  const newProduct: Product = {
    ...product,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  products.push(newProduct);
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
  return newProduct;
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const products = getProducts();
  const index = products.findIndex(p => p.id === id);

  if (index === -1) return null;

  products[index] = { ...products[index], ...updates };
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
  return products[index];
}

export function deleteProduct(id: string): boolean {
  const products = getProducts();
  const filtered = products.filter(p => p.id !== id);

  if (filtered.length === products.length) return false;

  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(filtered, null, 2));
  return true;
}

// User operations
export function getUsers(): User[] {
  const data = fs.readFileSync(USERS_FILE, 'utf-8');
  return JSON.parse(data);
}

export function findUser(username: string, password: string): User | undefined {
  const users = getUsers();
  return users.find(u => u.username === username && u.password === password);
}
