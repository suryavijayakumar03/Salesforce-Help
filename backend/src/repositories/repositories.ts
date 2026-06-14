import { prisma } from "../config/prisma.js";
import { BaseRepository } from "./base.repository.js";

export const leadRepository = new BaseRepository(prisma.lead, ["firstName", "lastName", "company", "email"], {
  convertedAccount: true,
  convertedContact: true,
  convertedOpportunity: true
});
export const accountRepository = new BaseRepository(prisma.account, ["name", "industry", "website", "phone"], {
  contacts: { where: { deletedAt: null } },
  opportunities: { where: { deletedAt: null } }
});
export const contactRepository = new BaseRepository(prisma.contact, ["firstName", "lastName", "email", "phone"], { account: true });
export const opportunityRepository = new BaseRepository(prisma.opportunity, ["name", "stage", "description"], { account: true });
