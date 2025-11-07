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

async function resetDatabase() {
  console.log('\n⚠️  WARNING: Database Reset Script\n');
  console.log('This will DELETE ALL data from:');
  console.log('  - Users');
  console.log('  - Products');
  console.log('  - Orders');
  console.log('  - Payments');
  console.log('  - Order Items\n');

  const confirm = await question('Are you ABSOLUTELY sure? Type "RESET" to confirm: ');

  if (confirm !== 'RESET') {
    console.log('❌ Reset cancelled');
    rl.close();
    await prisma.$disconnect();
    process.exit(0);
  }

  try {
    console.log('\n🗑️  Deleting data...\n');

    // Delete in order of dependencies
    await prisma.payment.deleteMany({});
    console.log('✅ Deleted all payments');

    await prisma.orderItem.deleteMany({});
    console.log('✅ Deleted all order items');

    await prisma.order.deleteMany({});
    console.log('✅ Deleted all orders');

    await prisma.product.deleteMany({});
    console.log('✅ Deleted all products');

    await prisma.user.deleteMany({});
    console.log('✅ Deleted all users');

    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🎉 Database reset successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n💡 Next steps:');
    console.log('  1. Run: npm run seed:admin    (Create admin user)');
    console.log('  2. Run: npm run seed:products (Seed products)');
    console.log('  3. Or run: npm run db:seed     (Full seed)\n');

  } catch (error: any) {
    console.error('❌ Error resetting database:', error.message);
    process.exit(1);
  } finally {
    rl.close();
    await prisma.$disconnect();
  }
}

resetDatabase();

