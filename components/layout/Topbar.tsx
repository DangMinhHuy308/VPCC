"use client";

import { Bell, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TopbarProps {
  title: string;
}

export function Topbar({ title }: TopbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-border h-[60px] flex items-center justify-between px-7">
      <h2 className="font-display text-xl text-foreground">{title}</h2>

      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="relative w-9 h-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="px-3 py-2 border-b">
              <p className="font-semibold text-sm">Thông báo</p>
            </div>
            <DropdownMenuItem className="flex gap-3 py-3 cursor-pointer">
              <span className="text-lg">🤖</span>
              <div>
                <p className="text-xs text-foreground leading-relaxed">
                  AI đã phân tích xong HS-2025-0248. Phát hiện 2 điều khoản cần
                  lưu ý.
                </p>
                <p className="text-[11px] text-muted-foreground mt-1">
                  5 phút trước
                </p>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex gap-3 py-3 cursor-pointer">
              <span className="text-lg">✅</span>
              <div>
                <p className="text-xs text-foreground leading-relaxed">
                  HS-2025-0246 đã được ký số và đóng dấu TSA thành công.
                </p>
                <p className="text-[11px] text-muted-foreground mt-1">
                  32 phút trước
                </p>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex gap-3 py-3 cursor-pointer">
              <span className="text-lg">💾</span>
              <div>
                <p className="text-xs text-foreground leading-relaxed">
                  Backup tự động lúc 02:00 hoàn thành. 14 tài liệu đã lưu lên
                  S3.
                </p>
                <p className="text-[11px] text-muted-foreground mt-1">
                  6 giờ trước
                </p>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* New case button */}
        <Button
          size="sm"
          className="gap-1.5 text-sm font-semibold"
          style={{ background: "var(--navy)" }}
        >
          <Plus size={15} />
          Hồ sơ mới
        </Button>
      </div>
    </header>
  );
}
