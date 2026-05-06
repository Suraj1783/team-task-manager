const { PrismaClient, Role } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash(
    "password123",
    10
  );

  await prisma.user.createMany({
    data: [
      {
        name: "Admin User",
        email: "admin@example.com",
        password: hashedPassword,
        role: Role.ADMIN,
      },
      {
        name: "Member User",
        email: "member@example.com",
        password: hashedPassword,
        role: Role.MEMBER,
      },
    ],
    skipDuplicates: true,
  });

  console.log("Seed data inserted");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });