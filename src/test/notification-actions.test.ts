import { describe, expect, it } from "vitest";
import { deleteAllNotifications, markAllRead } from "@/lib/notification-actions";

describe("Notification bulk actions", () => {
  it("marks every notice as read without removing or changing its content", () => {
    const items = [{ title: "Announcement", unread: true }, { title: "Security", unread: false }];
    expect(markAllRead(items)).toEqual([{ title: "Announcement", unread: false }, { title: "Security", unread: false }]);
    expect(items[0]?.unread).toBe(true);
  });
  it("deletes all notifications including read and unread notices", () => {
    expect(deleteAllNotifications([{ unread: true }, { unread: false }])).toEqual([]);
  });
});