import { Router } from "express";
import { accountSchema, contactSchema, leadSchema, opportunitySchema } from "../../../shared/src/index.js";
import { recordController } from "../controllers/record.controller.js";
import { authenticate } from "../middleware/auth.js";
import { accountRepository, contactRepository, leadRepository, opportunityRepository } from "../repositories/repositories.js";
import { RecordService } from "../services/record.service.js";
import { asyncHandler } from "../utils/errors.js";
import { convertLead } from "../services/lead.service.js";

function crudRoutes(service: RecordService) {
  const router = Router();
  const c = recordController(service);
  router.use(authenticate);
  router.get("/", c.list);
  router.post("/", c.create);
  router.post("/bulk-update", c.bulkUpdate);
  router.post("/bulk-delete", c.bulkDelete);
  router.get("/:id", c.get);
  router.put("/:id", c.update);
  router.delete("/:id", c.delete);
  return router;
}

export const leadRoutes = crudRoutes(new RecordService(leadRepository, leadSchema));
leadRoutes.post("/:id/convert", asyncHandler(async (req, res) => res.json(await convertLead(req.params.id, req.user?.id))));
export const accountRoutes = crudRoutes(new RecordService(accountRepository, accountSchema));
export const contactRoutes = crudRoutes(new RecordService(contactRepository, contactSchema));
export const opportunityRoutes = crudRoutes(new RecordService(opportunityRepository, opportunitySchema));
