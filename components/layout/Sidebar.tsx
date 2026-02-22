"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const navSections = [
  {
    label: "Tổng quan",
    items: [
      { href: "/dashboard", icon: "📊", label: "Dashboard" },
      { href: "/cases", icon: "📋", label: "Hồ sơ công chứng", badge: 12 },
      { href: "/documents", icon: "📄", label: "Tài liệu" },
    ],
  },
  {
    label: "Nghiệp vụ",
    items: [
      { href: "/appointments", icon: "📅", label: "Lịch hẹn", badge: 3 },
      { href: "/signatures", icon: "✍️", label: "Ký số Smart CA" },
      { href: "/timestamps", icon: "🕐", label: "Dấu thời gian TSA" },
    ],
  },
  {
    label: "Hệ thống",
    items: [
      { href: "/users", icon: "👥", label: "Người dùng" },
      { href: "/notifications", icon: "🔔", label: "Thông báo" },
      { href: "/backup", icon: "💾", label: "Backup" },
      { href: "/settings", icon: "⚙️", label: "Cài đặt" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="fixed top-0 left-0 h-screen w-60 flex flex-col z-50"
      style={{
        background: "var(--navy)",
        boxShadow: "4px 0 20px rgba(0,0,0,.18)",
      }}
    >
      {/* Logo */}
      <div
        className="px-5 py-7 border-b"
        style={{ borderColor: "rgba(201,168,76,.25)" }}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-2.5"
          style={{
            background: "linear-gradient(135deg, var(--gold), var(--gold-lt))",
            boxShadow: "0 4px 12px rgba(201,168,76,.35)",
          }}
        >
          ⚖️
        </div>
        <h1 className="font-display text-white text-[13px] leading-snug">
          Văn phòng
          <br />
          Công chứng ABC
        </h1>
        <span
          className="text-[11px] font-medium tracking-wide"
          style={{ color: "var(--gold)" }}
        >
          TP. Hồ Chí Minh
        </span>
      </div>

      {/* Nav */}
      <ScrollArea className="flex-1 py-4">
        {navSections.map((section) => (
          <div key={section.label} className="px-3 mb-1">
            <p
              className="text-[10px] font-semibold uppercase tracking-widest px-2 py-2"
              style={{ color: "rgba(255,255,255,.35)" }}
            >
              {section.label}
            </p>
            {section.items.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13.5px] font-medium mb-0.5 transition-all duration-150",
                    isActive
                      ? "text-yellow-200"
                      : "text-white/65 hover:text-white hover:bg-white/[.07]",
                  )}
                  style={
                    isActive
                      ? {
                          background:
                            "linear-gradient(135deg, rgba(201,168,76,.25), rgba(201,168,76,.12))",
                        }
                      : {}
                  }
                >
                  <span className="w-5 text-center text-[15px]">
                    {item.icon}
                  </span>
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span
                      className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                      style={{
                        background: "var(--gold)",
                        color: "var(--navy)",
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </ScrollArea>

      {/* User footer */}
      <div
        className="p-4 border-t flex items-center gap-2.5"
        style={{ borderColor: "rgba(255,255,255,.08)" }}
      >
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
          style={{
            background: "linear-gradient(135deg, var(--gold), var(--gold-lt))",
            color: "var(--navy)",
          }}
        >
          N
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white text-[13px] font-semibold truncate">
            Nguyễn Văn An
          </p>
          <p className="text-[11px]" style={{ color: "var(--gold)" }}>
            Admin hệ thống
          </p>
        </div>
        <span className="text-white/40 cursor-pointer text-base">→</span>
      </div>
    </aside>
  );
}
