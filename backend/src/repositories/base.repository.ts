export class BaseRepository {
  constructor(private delegate: any, private searchable: string[], private include?: unknown) {}

  list(query: Record<string, string | undefined>) {
    const page = Math.max(Number(query.page || 1), 1);
    const pageSize = Math.min(Math.max(Number(query.pageSize || 10), 1), 100);
    const search = query.search?.trim();
    const where: any = { deletedAt: null };
    if (search) {
      where.OR = this.searchable.map((field) => ({ [field]: { contains: search, mode: "insensitive" } }));
    }
    const orderBy = query.sortBy ? { [query.sortBy]: query.sortOrder === "desc" ? "desc" : "asc" } : { createdAt: "desc" };
    return Promise.all([
      this.delegate.findMany({ where, include: this.include, orderBy, skip: (page - 1) * pageSize, take: pageSize }),
      this.delegate.count({ where })
    ]).then(([data, total]) => ({ data, total, page, pageSize }));
  }

  findById(id: string) {
    return this.delegate.findFirst({ where: { id, deletedAt: null }, include: this.include });
  }

  create(data: unknown) {
    return this.delegate.create({ data, include: this.include });
  }

  update(id: string, data: unknown) {
    return this.delegate.update({ where: { id }, data, include: this.include });
  }

  softDelete(id: string) {
    return this.delegate.update({ where: { id }, data: { deletedAt: new Date() } });
  }

  bulkUpdate(ids: string[], data: unknown) {
    return this.delegate.updateMany({ where: { id: { in: ids }, deletedAt: null }, data });
  }

  bulkDelete(ids: string[]) {
    return this.delegate.updateMany({ where: { id: { in: ids }, deletedAt: null }, data: { deletedAt: new Date() } });
  }
}
