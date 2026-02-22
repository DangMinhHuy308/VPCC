import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Appointment } from "@/components/types/index";

const statusCfg = {
  CONFIRMED: {
    label: "Đã xác nhận",
    className: "bg-green-50 text-green-700",
    dot: "bg-green-500",
  },
  SCHEDULED: {
    label: "Chờ xác nhận",
    className: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
  },
  COMPLETED: {
    label: "Hoàn thành",
    className: "bg-slate-100 text-slate-600",
    dot: "bg-slate-400",
  },
  CANCELLED: {
    label: "Đã hủy",
    className: "bg-red-50 text-red-600",
    dot: "bg-red-400",
  },
};

interface AppointmentListProps {
  appointments: Appointment[];
}

export function AppointmentList({ appointments }: AppointmentListProps) {
  return (
    <div className="bg-white border border-border rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div>
          <p className="font-semibold text-[15px]">Lịch hẹn hôm nay</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {new Date().toLocaleDateString("vi-VN", {
              weekday: "long",
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            })}
          </p>
        </div>
        <Button variant="outline" size="sm" className="text-xs h-8">
          + Thêm
        </Button>
      </div>

      <div className="divide-y divide-border">
        {appointments.map((appt) => {
          const time = new Date(appt.scheduledAt);
          const hours = time.getHours().toString().padStart(2, "0");
          const mins = time.getMinutes().toString().padStart(2, "0");
          const ampm = time.getHours() < 12 ? "SA" : "CH";
          const cfg = statusCfg[appt.status];

          return (
            <div
              key={appt.id}
              className="flex items-start gap-3 px-5 py-3.5 hover:bg-muted/20 transition-colors"
            >
              {/* Time */}
              <div className="text-center w-11 shrink-0">
                <p className="text-[13px] font-bold text-foreground">
                  {hours}:{mins}
                </p>
                <p className="text-[10px] text-muted-foreground">{ampm}</p>
              </div>

              {/* Dot */}
              <div
                className={cn("w-2 h-2 rounded-full mt-1.5 shrink-0", cfg.dot)}
              />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-foreground truncate">
                  {appt.customerName}
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                  {appt.type}
                </p>
                <span
                  className={cn(
                    "inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1",
                    cfg.className,
                  )}
                >
                  {cfg.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
