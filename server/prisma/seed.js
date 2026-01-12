import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // 1. Create Subjects
  const subjects = [
    {
      title: 'Physics',
      description: 'Master derivations and concepts visually.',
      icon: 'Atom',
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Chemistry',
      description: 'Reactions and formulas at your fingertips.',
      icon: 'FlaskConical',
      gradient: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Mathematics',
      description: 'Solve complex calculus with simple steps.',
      icon: 'Calculator',
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  for (const subject of subjects) {
    // Upsert = Create if not exists, Update if exists
    await prisma.subject.upsert({
      where: { id: subject.title }, // We'll use title as ID for simplicity in seeding logic if we could, but here we just create
      update: {},
      create: subject,
    }).catch(() => {
        // If upsert fails due to ID mismatch, just create
        return prisma.subject.create({ data: subject })
    });
  }

  // 2. Create a Dummy Chapter for Physics
  const physics = await prisma.subject.findFirst({ where: { title: 'Physics' } });
  
  if (physics) {
    await prisma.chapter.create({
      data: {
        title: 'Electric Charges and Fields',
        videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Placeholder
        notesUrl: 'https://example.com/notes.pdf',
        isFree: true,
        subjectId: physics.id
      }
    });
    console.log('✅ Created Demo Chapter: Electric Charges');
  }

  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });