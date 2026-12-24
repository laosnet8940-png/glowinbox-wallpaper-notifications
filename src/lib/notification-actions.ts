export function markAllRead<T extends { unread: boolean }>(items: T[]): T[] {
  return items.map((item) => ({ ...item, unread: false }));
}

export function deleteAllNotifications<T>(items: T[]): T[] {
  return items.filter(() => false);
}