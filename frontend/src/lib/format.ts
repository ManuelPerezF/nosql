export function formatDate(value: string): string {
  return value.slice(0, 10);
}

export function formatId(id: unknown): string {
  if (typeof id === "string") return id;
  if (id && typeof id === "object" && "$oid" in (id as object)) {
    return (id as { $oid: string }).$oid;
  }
  return String(id);
}
