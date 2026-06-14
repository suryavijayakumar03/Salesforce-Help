import type { Request, Response } from "express";
import type { RecordService } from "../services/record.service.js";
import { asyncHandler } from "../utils/errors.js";

export function recordController(service: RecordService) {
  return {
    list: asyncHandler(async (req: Request, res: Response) => res.json(await service.list(req.query as Record<string, string | undefined>))),
    get: asyncHandler(async (req: Request, res: Response) => res.json(await service.get(req.params.id))),
    create: asyncHandler(async (req: Request, res: Response) => res.status(201).json(await service.create(req.body, req.user?.id))),
    update: asyncHandler(async (req: Request, res: Response) => res.json(await service.update(req.params.id, req.body, req.user?.id))),
    delete: asyncHandler(async (req: Request, res: Response) => res.json(await service.delete(req.params.id))),
    bulkUpdate: asyncHandler(async (req: Request, res: Response) => res.json(await service.bulkUpdate(req.body, req.user?.id))),
    bulkDelete: asyncHandler(async (req: Request, res: Response) => res.json(await service.bulkDelete(req.body)))
  };
}
