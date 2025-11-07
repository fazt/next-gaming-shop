import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function listUsers() {
  console.log('\n👥 List of Users\n');

  try {
    const users = await prisma.user.findMany({
      include: {
        _count: {
          select: {
            orders: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    if (users.length === 0) {
      console.log('No users found in the database.\n');
      return;
    }

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('ID  | Username          | Role      | Orders | Created At');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    users.forEach(user => {
      const id = user.id.toString().padEnd(3);
      const username = user.username.padEnd(17);
      const role = (user.isAdmin ? 'Admin' : 'User').padEnd(9);
      const orders = user._count.orders.toString().padEnd(6);
      const createdAt = new Date(user.createdAt).toLocaleDateString();

      console.log(`${id} | ${username} | ${role} | ${orders} | ${createdAt}`);
    });

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`\nTotal Users: ${users.length}`);
    console.log(`Admins: ${users.filter(u => u.isAdmin).length}`);
    console.log(`Regular Users: ${users.filter(u => !u.isAdmin).length}\n`);

  } catch (error: any) {
    console.error('❌ Error listing users:', error.message);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

listUsers();

