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

async function deleteUser() {
  console.log('\n🗑️  Delete User Script\n');

  try {
    const username = await question('Enter username to delete: ');
    
    if (!username) {
      console.error('❌ Username is required');
      process.exit(1);
    }

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { username },
      include: {
        _count: {
          select: {
            orders: true
          }
        }
      }
    });

    if (!user) {
      console.error(`❌ User "${username}" not found`);
      process.exit(1);
    }

    console.log('\nUser Details:');
    console.log(`ID:       ${user.id}`);
    console.log(`Username: ${user.username}`);
    console.log(`Role:     ${user.isAdmin ? 'Admin' : 'User'}`);
    console.log(`Orders:   ${user._count.orders}`);

    if (user.id === 1) {
      console.error('\n❌ Cannot delete the primary admin user (ID: 1)');
      process.exit(1);
    }

    const confirm = await question('\n⚠️  Are you sure you want to delete this user? (yes/no): ');
    
    if (confirm.toLowerCase() !== 'yes') {
      console.log('❌ Deletion cancelled');
      process.exit(0);
    }

    // Delete user
    await prisma.user.delete({
      where: { username }
    });

    console.log(`\n✅ User "${username}" deleted successfully!\n`);

  } catch (error: any) {
    console.error('❌ Error deleting user:', error.message);
    process.exit(1);
  } finally {
    rl.close();
    await prisma.$disconnect();
  }
}

deleteUser();

