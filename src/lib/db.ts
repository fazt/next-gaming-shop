import { Product, User } from '@/types';
import { prisma } from './prisma';

// Product operations
export async function getProducts(): Promise<Product[]> {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  });
  
  return products.map(p => ({
    id: p.id.toString(),
    name: p.name,
    description: p.description,
    price: p.price,
    imageUrl: p.imageUrl,
    category: p.category,
    stock: p.stock,
    createdAt: p.createdAt.toISOString()
  }));
}

export async function getProductById(id: string): Promise<Product | null> {
  const product = await prisma.product.findUnique({
    where: { id: parseInt(id) }
  });
  
  if (!product) return null;
  
  return {
    id: product.id.toString(),
    name: product.name,
    description: product.description,
    price: product.price,
    imageUrl: product.imageUrl,
    category: product.category,
    stock: product.stock,
    createdAt: product.createdAt.toISOString()
  };
}

export async function createProduct(product: Omit<Product, 'id' | 'createdAt'>): Promise<Product> {
  const newProduct = await prisma.product.create({
    data: {
      name: product.name,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl,
      category: product.category,
      stock: product.stock
    }
  });
  
  return {
    id: newProduct.id.toString(),
    name: newProduct.name,
    description: newProduct.description,
    price: newProduct.price,
    imageUrl: newProduct.imageUrl,
    category: newProduct.category,
    stock: newProduct.stock,
    createdAt: newProduct.createdAt.toISOString()
  };
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
  try {
    const product = await prisma.product.update({
      where: { id: parseInt(id) },
      data: {
        ...(updates.name && { name: updates.name }),
        ...(updates.description && { description: updates.description }),
        ...(updates.price !== undefined && { price: updates.price }),
        ...(updates.imageUrl && { imageUrl: updates.imageUrl }),
        ...(updates.category && { category: updates.category }),
        ...(updates.stock !== undefined && { stock: updates.stock })
      }
    });
    
    return {
      id: product.id.toString(),
      name: product.name,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl,
      category: product.category,
      stock: product.stock,
      createdAt: product.createdAt.toISOString()
    };
  } catch (error) {
    return null;
  }
}

export async function deleteProduct(id: string): Promise<boolean> {
  try {
    await prisma.product.delete({
      where: { id: parseInt(id) }
    });
    return true;
  } catch (error) {
    return false;
  }
}

// User operations
export async function findUser(username: string, password: string): Promise<User | null> {
  const user = await prisma.user.findFirst({
    where: {
      username,
      password
    }
  });
  
  if (!user) return null;
  
  return {
    username: user.username,
    password: user.password,
    isAdmin: user.isAdmin
  };
}

export async function createUser(username: string, password: string, isAdmin: boolean = false): Promise<User | null> {
  try {
    const existingUser = await prisma.user.findUnique({
      where: { username }
    });
    
    if (existingUser) return null;
    
    const newUser = await prisma.user.create({
      data: {
        username,
        password,
        isAdmin
      }
    });
    
    return {
      username: newUser.username,
      password: newUser.password,
      isAdmin: newUser.isAdmin
    };
  } catch (error) {
    return null;
  }
}
