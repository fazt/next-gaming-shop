import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seedAdmin() {
  console.log('\n👤 Creating admin user...\n');

  try {
    // Check if admin already exists
    const existingAdmin = await prisma.user.findUnique({
      where: { username: 'admin' }
    });

    if (existingAdmin) {
      console.log('ℹ️  Admin user already exists');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log(`ID:       ${existingAdmin.id}`);
      console.log(`Username: ${existingAdmin.username}`);
      console.log(`Created:  ${existingAdmin.createdAt}`);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
      return;
    }

    // Create admin user
    const admin = await prisma.user.create({
      data: {
        username: 'admin',
        password: 'admin123',
        isAdmin: true,
      },
    });

    console.log('✅ Admin user created successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`ID:       ${admin.id}`);
    console.log(`Username: ${admin.username}`);
    console.log(`Password: admin123`);
    console.log(`Role:     Admin`);
    console.log(`Created:  ${admin.createdAt}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  } catch (error: any) {
    console.error('❌ Error creating admin:', error.message);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seedAdmin();

