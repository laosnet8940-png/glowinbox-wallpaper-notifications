import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, Settings } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import background from "@/assets/notifications-background.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Notifications" },
    { name: "description", content: "Your latest announcements, promotions and account notices." },
    { property: "og:title", content: "Notifications" },
    { property: "og:description", content: "Your latest announcements, promotions and account notices." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const notices = [
  { title: "System Announcement", text: "Trading hours will be extended from", second: "08:00 AM to 12:00 AM (UTC).", time: "1h ago", icon: "📣", kind: "announcement", unread: true },
  { title: "Promotion Alert", text: "Get 20% bonus on your next deposit!", time: "2h ago", icon: "🎁", kind: "promotion", unread: true },
  { title: "Security Notice", text: "For your account safety, please enable", second: "2FA authentication.", time: "1 day ago", icon: "🛡️", kind: "security", unread: false },
  { title: "Important Update", text: "Our platform will undergo maintenance", second: "on Dec 25, 2026 from 00:00 to 02:00 (UTC).", time: "2 days ago", icon: "i", kind: "information", unread: false },
  { title: "General Notice", text: "Thank you for being with us!", time: "3 days ago", icon: "🔔", kind: "general", unread: false },
];

function Index() {
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<(typeof notices)[number] | null>(null);
  useEffect(() => setReady(true), []);
  return (
    <main className="notification-page">
      <div className="notification-screen">
        <img className="page-art" src={background.url} alt="" fetchPriority="high" />
        <div className="screen-content">
          <header className="screen-header">
            <button className="round-control" aria-label="Go back" onClick={() => { if (window.history.length > 1) window.history.back(); }}><ChevronLeft /></button>
            <h1>Notifications</h1>
            <Dialog>
              <DialogTrigger asChild><button className="round-control" aria-label="Notification settings" disabled={!ready}><Settings fill="currentColor" /></button></DialogTrigger>
              <DialogContent className="notice-dialog">
                <DialogTitle>Notification settings</DialogTitle>
                <DialogDescription>You're viewing a preview of your notification center. Live notification preferences are not connected yet.</DialogDescription>
              </DialogContent>
            </Dialog>
          </header>
          <section className="notification-list" aria-label="Notifications">
            {notices.map((notice) => (
              <button className={`notification-card ${notice.second ? "two-line" : "one-line"}`} key={notice.title} onClick={() => setSelected(notice)} aria-label={`View ${notice.title}`}>
                <span className={`notice-icon ${notice.kind}`} aria-hidden="true">{notice.icon}{notice.kind === "security" && <span className="shield-check">✓</span>}</span>
                <span className="gold-rule" aria-hidden="true" />
                <span className="notice-copy"><span className="notice-title">{notice.title}</span><span className="notice-description">{notice.text}{notice.second && <><br />{notice.second}</>}</span></span>
                <span className="notice-time">{notice.time}</span>
                {notice.unread && <span className="unread-dot" aria-label="Unread" />}
              </button>
            ))}
          </section>
          <footer className="list-footer"><div className="end-ornament" aria-hidden="true"><span /><i /><span /></div><p>No more notifications</p></footer>
        </div>
      </div>
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="notice-dialog"><DialogTitle>{selected?.title}</DialogTitle><DialogDescription>{selected?.text} {selected?.second}</DialogDescription><p className="text-sm text-muted-foreground">{selected?.time}</p></DialogContent>
      </Dialog>
    </main>
  );
}
