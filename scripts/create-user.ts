import { PrismaClient } from '@prisma/client';
import * as readline from 'readline';

const prisma = new PrismaClient();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(query, resolve);
  });
}

async function createUser() {
  console.log('\n🔧 Create New User Script\n');

  try {
    const username = await question('Enter username: ');
    
    if (!username || username.length < 3) {
      console.error('❌ Username must be at least 3 characters long');
      process.exit(1);
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { username }
    });

    if (existingUser) {
      console.error(`❌ User "${username}" already exists`);
      process.exit(1);
    }

    const password = await question('Enter password: ');
    
    if (!password || password.length < 6) {
      console.error('❌ Password must be at least 6 characters long');
      process.exit(1);
    }

    const isAdminInput = await question('Is admin? (y/n): ');
    const isAdmin = isAdminInput.toLowerCase() === 'y';

    // Create user
    const user = await prisma.user.create({
      data: {
        username,
        password,
        isAdmin
      }
    });

    console.log('\n✅ User created successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`ID:       ${user.id}`);
    console.log(`Username: ${user.username}`);
    console.log(`Role:     ${user.isAdmin ? 'Admin' : 'User'}`);
    console.log(`Created:  ${user.createdAt}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  } catch (error: any) {
    console.error('❌ Error creating user:', error.message);
    process.exit(1);
  } finally {
    rl.close();
    await prisma.$disconnect();
  }
}

createUser();

