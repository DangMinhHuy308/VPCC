import { Topbar } from "@/components/layout/Topbar";
import { StatCard } from "@/components/dashboard/StatCard";
import { CasesTable } from "@/components/dashboard/CasesTable";
import { AppointmentList } from "@/components/dashboard/AppointmentList";
import { NotificationPanel } from "@/components/dashboard/NotificationPanel";
import type { Case, Appointment, Notification } from "@/components/types/index";

// ── Mock data (sau này thay bằng API call) ──────────────────

const mockCases: Case[] = [
  {
    id: 1,
    caseNumber: "HS-2025-0248",
    title: "Hợp đồng mua bán nhà đất",
    type: "REAL_ESTATE",
    status: "PENDING_SIGN",
    customerName: "Trần Thị Bình",
    feePaid: false,
    createdAt: "2025-02-22T08:15:00",
  },
  {
    id: 2,
    caseNumber: "HS-2025-0247",
    title: "Di chúc thừa kế",
    type: "WILL",
    status: "PROCESSING",
    customerName: "Lê Văn Cường",
    feePaid: false,
    createdAt: "2025-02-21T10:00:00",
  },
  {
    id: 3,
    caseNumber: "HS-2025-0246",
    title: "Ủy quyền xe ô tô",
    type: "POWER_OF_ATTORNEY",
    status: "COMPLETED",
    customerName: "Phạm Thị Dung",
    feePaid: true,
    createdAt: "2025-02-20T09:30:00",
  },
  {
    id: 4,
    caseNumber: "HS-2025-0245",
    title: "Hợp đồng góp vốn",
    type: "BUSINESS",
    status: "PROCESSING",
    customerName: "Công ty TNHH XYZ",
    feePaid: false,
    createdAt: "2025-02-19T14:00:00",
  },
  {
    id: 5,
    caseNumber: "HS-2025-0244",
    title: "Hợp đồng tặng cho",
    type: "REAL_ESTATE",
    status: "REJECTED",
    customerName: "Nguyễn Minh Hùng",
    feePaid: false,
    createdAt: "2025-02-18T11:00:00",
  },
];

const mockAppointments: Appointment[] = [
  {
    id: 1,
    customerName: "Trần Thị Bình",
    type: "Hợp đồng mua bán nhà đất",
    scheduledAt: "2025-02-22T08:30:00",
    status: "CONFIRMED",
  },
  {
    id: 2,
    customerName: "Lê Văn Cường",
    type: "Di chúc thừa kế",
    scheduledAt: "2025-02-22T10:00:00",
    status: "SCHEDULED",
  },
  {
    id: 3,
    customerName: "Công ty TNHH XYZ",
    type: "Hợp đồng góp vốn",
    scheduledAt: "2025-02-22T14:00:00",
    status: "CONFIRMED",
  },
];

const mockNotifications: Notification[] = [
  {
    id: 1,
    icon: "🤖",
    iconBg: "#fef3c7",
    isRead: false,
    message:
      "AI đã phân tích xong HS-2025-0248. Phát hiện 2 điều khoản cần lưu ý.",
    time: "5 phút trước",
  },
  {
    id: 2,
    icon: "✅",
    iconBg: "#dcfce7",
    isRead: false,
    message: "HS-2025-0246 đã được ký số và đóng dấu TSA thành công.",
    time: "32 phút trước",
  },
  {
    id: 3,
    icon: "💾",
    iconBg: "#dbeafe",
    isRead: true,
    message:
      "Backup tự động lúc 02:00 hoàn thành. 14 tài liệu đã được lưu lên S3.",
    time: "6 giờ trước",
  },
];

const stats = [
  {
    label: "Tổng hồ sơ",
    value: 248,
    sub: '<b class="text-green-600">+12</b> so với tuần trước',
    icon: "📋",
    color: "navy" as const,
  },
  {
    label: "Đang xử lý",
    value: 34,
    sub: "12 chờ ký số",
    icon: "⏳",
    color: "amber" as const,
  },
  {
    label: "Hoàn thành hôm nay",
    value: 7,
    sub: '<b class="text-green-600">+3</b> so với hôm qua',
    icon: "✅",
    color: "green" as const,
  },
  {
    label: "Lịch hẹn hôm nay",
    value: 5,
    sub: "2 chưa xác nhận",
    icon: "📅",
    color: "blue" as const,
  },
];

// ───────────────────────────────────────────────────────────

export default function DashboardPage() {
  return (
    <>
      <Topbar title="Dashboard" />

      <main className="flex-1 p-7 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} delay={i * 60} />
          ))}
        </div>

        {/* Main content */}
        <div className="grid grid-cols-[1fr_360px] gap-5">
          {/* Cases table */}
          <CasesTable cases={mockCases} />

          {/* Right panels */}
          <div className="flex flex-col gap-4">
            <AppointmentList appointments={mockAppointments} />
            <NotificationPanel notifications={mockNotifications} />
          </div>
        </div>
      </main>
    </>
  );
}
