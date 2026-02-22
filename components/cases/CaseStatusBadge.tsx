import { cn } from "@/lib/utils";

export type CaseStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "PROCESSING"
  | "PENDING_SIGN"
  | "SIGNED"
  | "COMPLETED"
  | "REJECTED"
  | "CANCELLED";

const statusConfig: Record<CaseStatus, { label: string; className: string }> = {
  DRAFT: { label: "Nháp", className: "bg-gray-100 text-gray-600" },
  SUBMITTED: { label: "Đã nộp", className: "bg-slate-100 text-slate-600" },
  PROCESSING: { label: "Đang xử lý", className: "bg-amber-100 text-amber-800" },
  PENDING_SIGN: { label: "Chờ ký", className: "bg-blue-100 text-blue-800" },
  SIGNED: { label: "Đã ký", className: "bg-purple-100 text-purple-800" },
  COMPLETED: { label: "Hoàn thành", className: "bg-green-100 text-green-800" },
  REJECTED: { label: "Từ chối", className: "bg-red-100 text-red-800" },
  CANCELLED: { label: "Đã hủy", className: "bg-gray-100 text-gray-500" },
};

const dotColor: Record<CaseStatus, string> = {
  DRAFT: "bg-gray-400",
  SUBMITTED: "bg-slate-400",
  PROCESSING: "bg-amber-500",
  PENDING_SIGN: "bg-blue-500",
  SIGNED: "bg-purple-500",
  COMPLETED: "bg-green-500",
  REJECTED: "bg-red-500",
  CANCELLED: "bg-gray-400",
};

export function CaseStatusBadge({ status }: { status: CaseStatus }) {
  const cfg = statusConfig[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold",
        cfg.className,
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full", dotColor[status])} />
      {cfg.label}
    </span>
  );
}
