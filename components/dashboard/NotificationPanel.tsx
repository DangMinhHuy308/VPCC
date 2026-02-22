import type { Notification } from "@/components/types/index";

interface NotificationPanelProps {
  notifications: Notification[];
}

export function NotificationPanel({ notifications }: NotificationPanelProps) {
  return (
    <div className="bg-white border border-border rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-border">
        <p className="font-semibold text-[15px]">Thông báo mới</p>
      </div>

      <div className="divide-y divide-border">
        {notifications.map((n) => (
          <div
            key={n.id}
            className="flex items-start gap-2.5 px-5 py-3.5 hover:bg-muted/20 transition-colors"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[15px] shrink-0"
              style={{ background: n.iconBg }}
            >
              {n.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12.5px] text-foreground leading-relaxed">
                {n.message}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {n.time}
              </p>
            </div>
            {!n.isRead && (
              <div
                className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                style={{ background: "var(--gold)" }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
