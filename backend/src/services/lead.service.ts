import { addDays } from "../utils/time.js";
import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/errors.js";

export async function convertLead(id: string, userId?: string) {
  const lead = await prisma.lead.findFirst({
    where: { id, deletedAt: null },
    include: { convertedAccount: true, convertedContact: true, convertedOpportunity: true }
  });
  if (!lead) throw new AppError(404, "Lead not found");
  if (lead.status === "Converted" || lead.convertedAccountId) throw new AppError(409, "Lead has already been converted");

  return prisma.$transaction(async (tx) => {
    const account = await tx.account.create({
      data: {
        name: lead.company,
        industry: lead.industry,
        phone: lead.phone,
        billingAddress: lead.address,
        type: "Prospect",
        originalLeadId: lead.id,
        createdById: userId,
        updatedById: userId
      }
    });
    const contact = await tx.contact.create({
      data: {
        firstName: lead.firstName,
        lastName: lead.lastName,
        email: lead.email,
        phone: lead.phone,
        accountId: account.id,
        originalLeadId: lead.id,
        createdById: userId,
        updatedById: userId
      }
    });
    const opportunity = await tx.opportunity.create({
      data: {
        name: `${lead.company} Opportunity`,
        stage: "Prospecting",
        amount: 0,
        closeDate: addDays(new Date(), 30),
        accountId: account.id,
        originalLeadId: lead.id,
        createdById: userId,
        updatedById: userId
      }
    });
    const convertedLead = await tx.lead.update({
      where: { id: lead.id },
      data: {
        status: "Converted",
        convertedAt: new Date(),
        convertedAccountId: account.id,
        convertedContactId: contact.id,
        convertedOpportunityId: opportunity.id,
        updatedById: userId
      },
      include: { convertedAccount: true, convertedContact: true, convertedOpportunity: true }
    });
    return { lead: convertedLead, account, contact, opportunity };
  });
}
