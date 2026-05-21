process.env.DATABASE_URL = "file:./dev.db";
console.log("Database URL set in process.env:", process.env.DATABASE_URL);

const { PrismaClient } = require('@prisma/client');
try {
  console.log("Attempting new PrismaClient({})...");
  const prisma = new PrismaClient({});
  console.log("Success! PrismaClient({}) instantiated.");
  
  console.log("Trying to execute a query (prisma.lead.count)...");
  prisma.lead.count().then(count => {
    console.log("Query success! Count is:", count);
    prisma.$disconnect();
  }).catch(err => {
    console.error("Query failed:", err);
    prisma.$disconnect();
  });
} catch (e) {
  console.error("Failed to instantiate:", e);
}
