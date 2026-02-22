"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, Download } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CaseStatusBadge } from "@/components/cases/CaseStatusBadge";
import type { Case } from "@/components/types/index";

const caseTypeLabel: Record<string, string> = {
  CONTRACT: "Hợp đồng",
  WILL: "Di chúc",
  POWER_OF_ATTORNEY: "Ủy quyền",
  REAL_ESTATE: "Bất động sản",
  BUSINESS: "Doanh nghiệp",
  OTHER: "Khác",
};

interface CasesTableProps {
  cases: Case[];
}

export function CasesTable({ cases }: CasesTableProps) {
  const [search, setSearch] = useState("");

  const filtered = cases.filter(
    (c) =>
      c.caseNumber.toLowerCase().includes(search.toLowerCase()) ||
      c.customerName.toLowerCase().includes(search.toLowerCase()) ||
      c.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="bg-white border border-border rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div>
          <p className="font-semibold text-[15px] text-foreground">
            Hồ sơ gần đây
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Cập nhật lúc 14:32 hôm nay
          </p>
        </div>
        <Button variant="outline" size="sm" className="text-xs font-medium">
          Xem tất cả →
        </Button>
      </div>

      {/* Search + Filter */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
        <div className="relative flex-1">
          <Search
            size={13}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            className="pl-8 h-9 text-sm bg-muted/50"
            placeholder="Tìm số hồ sơ, tên khách hàng..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 text-xs h-9 shrink-0"
        >
          <SlidersHorizontal size={13} /> Lọc
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 text-xs h-9 shrink-0"
        >
          <Download size={13} /> Excel
        </Button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-muted/50">
              {[
                "Hồ sơ",
                "Loại",
                "Khách hàng",
                "Trạng thái",
                "Ngày nộp",
                "",
              ].map((h) => (
                <th
                  key={h}
                  className="px-5 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wide text-muted-foreground border-b border-border"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr
                key={c.id}
                className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
              >
                <td className="px-5 py-3.5">
                  <p className="font-bold text-xs text-foreground">
                    {c.caseNumber}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-[160px]">
                    {c.title}
                  </p>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-xs text-muted-foreground">
                    {caseTypeLabel[c.type]}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-[13px]">{c.customerName}</span>
                </td>
                <td className="px-5 py-3.5">
                  <CaseStatusBadge status={c.status} />
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-xs text-muted-foreground">
                    {new Date(c.createdAt).toLocaleDateString("vi-VN")}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <button className="px-2.5 py-1 border border-border rounded-md text-[11px] font-semibold text-foreground hover:bg-foreground hover:text-background transition-all">
                    Xem
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
