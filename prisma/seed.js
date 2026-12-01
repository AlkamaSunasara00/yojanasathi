// prisma/seed.js — Phase 2 seed script.
// Reads data/schemes.json (the source of truth) and upserts every scheme
// plus its rules into Supabase PostgreSQL via Prisma.
// Run:  node prisma/seed.js
// Safe to run again: upsert by id, and rules are replaced deterministically.

const fs = require("fs");
const path = require("path");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const file = path.join(__dirname, "..", "data", "schemes.json");
  const schemes = JSON.parse(fs.readFileSync(file, "utf8"));

  for (const s of schemes) {
    const { rules, ...schemeFields } = s;
    await prisma.scheme.upsert({
      where: { id: s.id },
      update: { ...schemeFields },
      create: { ...schemeFields },
    });
    // Replace rules deterministically so re-seeding never duplicates.
    await prisma.schemeRule.deleteMany({ where: { schemeId: s.id } });
    for (let i = 0; i < (rules || []).length; i++) {
      await prisma.schemeRule.create({
        data: { schemeId: s.id, rule: rules[i], sortOrder: i },
      });
    }
    console.log("seeded", s.id);
  }

  console.log(`Done. ${schemes.length} schemes seeded.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
