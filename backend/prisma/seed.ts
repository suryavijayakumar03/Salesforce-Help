import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const industries = ["Technology", "Finance", "Healthcare", "Retail", "Manufacturing", "Education"];
const stages = ["Prospecting", "Qualification", "Proposal", "Negotiation", "Closed Won", "Closed Lost"];
const leadStatuses = ["New", "Working", "Qualified", "Unqualified"];

async function main() {
  await prisma.opportunity.deleteMany();
  await prisma.contact.deleteMany();
  await prisma.lead.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: {
      name: "Avery Admin",
      email: "admin@crm.local",
      password: await bcrypt.hash("password123", 10),
      role: "ADMIN"
    }
  });
  const user = await prisma.user.create({
    data: {
      name: "Sam Seller",
      email: "user@crm.local",
      password: await bcrypt.hash("password123", 10),
      role: "USER"
    }
  });

  const accounts = await Promise.all(
    Array.from({ length: 10 }).map((_, i) =>
      prisma.account.create({
        data: {
          name: `${["Acme", "Northstar", "CloudPeak", "Vertex", "BlueRiver"][i % 5]} ${i + 1}`,
          industry: industries[i % industries.length],
          website: `https://example${i + 1}.com`,
          phone: `+1 415 555 ${String(1000 + i)}`,
          billingAddress: `${100 + i} Market Street, San Francisco, CA`,
          type: i % 3 === 0 ? "Customer" : "Prospect",
          createdById: admin.id,
          updatedById: admin.id
        }
      })
    )
  );

  await Promise.all(
    Array.from({ length: 20 }).map((_, i) =>
      prisma.lead.create({
        data: {
          firstName: ["Mia", "Noah", "Isha", "Leo", "Ava"][i % 5],
          lastName: `Lead${i + 1}`,
          company: `${["Nimbus", "Orbit", "Summit", "Atlas", "Signal"][i % 5]} Labs`,
          email: `lead${i + 1}@example.com`,
          phone: `+1 650 555 ${String(2000 + i)}`,
          leadSource: ["Web", "Phone Inquiry", "Partner Referral", "Other"][i % 4],
          status: leadStatuses[i % leadStatuses.length],
          industry: industries[i % industries.length],
          address: `${200 + i} Mission Street, San Francisco, CA`,
          createdById: user.id,
          updatedById: user.id
        }
      })
    )
  );

  await Promise.all(
    Array.from({ length: 15 }).map((_, i) =>
      prisma.contact.create({
        data: {
          firstName: ["Priya", "Ethan", "Sofia", "Mateo", "Nora"][i % 5],
          lastName: `Contact${i + 1}`,
          email: `contact${i + 1}@example.com`,
          phone: `+1 212 555 ${String(3000 + i)}`,
          title: ["VP Sales", "Director", "Manager", "Founder"][i % 4],
          department: ["Sales", "Operations", "Finance", "IT"][i % 4],
          accountId: accounts[i % accounts.length].id,
          createdById: admin.id,
          updatedById: admin.id
        }
      })
    )
  );

  await Promise.all(
    Array.from({ length: 12 }).map((_, i) =>
      prisma.opportunity.create({
        data: {
          name: `${accounts[i % accounts.length].name} Expansion`,
          stage: stages[i % stages.length],
          amount: 10000 + i * 2500,
          closeDate: new Date(Date.now() + (i + 10) * 86400000),
          accountId: accounts[i % accounts.length].id,
          description: "Pipeline opportunity for a strategic CRM engagement.",
          createdById: user.id,
          updatedById: user.id
        }
      })
    )
  );
}

main()
  .then(async () => {
    console.log("Seeded Lightning CRM demo data");
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
