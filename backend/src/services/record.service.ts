import { z, type AnyZodObject } from "zod";
import { AppError } from "../utils/errors.js";
import type { BaseRepository } from "../repositories/base.repository.js";

export class RecordService {
  constructor(private repository: BaseRepository, private schema: AnyZodObject) {}

  list(query: Record<string, string | undefined>) {
    return this.repository.list(query);
  }

  async get(id: string) {
    const record = await this.repository.findById(id);
    if (!record) throw new AppError(404, "Record not found");
    return record;
  }

  create(input: unknown, userId?: string) {
    return this.repository.create({ ...this.schema.parse(input), createdById: userId, updatedById: userId });
  }

  update(id: string, input: unknown, userId?: string) {
    return this.repository.update(id, { ...this.schema.partial().parse(input), updatedById: userId });
  }

  delete(id: string) {
    return this.repository.softDelete(id);
  }

  bulkUpdate(input: unknown, userId?: string) {
    const parsed = z.object({ ids: z.array(z.string().uuid()).min(1), data: this.schema.partial() }).parse(input);
    return this.repository.bulkUpdate(parsed.ids, { ...parsed.data, updatedById: userId });
  }

  bulkDelete(input: unknown) {
    const parsed = z.object({ ids: z.array(z.string().uuid()).min(1) }).parse(input);
    return this.repository.bulkDelete(parsed.ids);
  }
}
