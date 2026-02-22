import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  sub: string;
  icon: string;
  color: "navy" | "amber" | "green" | "blue";
  delay?: number;
}

const colorMap = {
  navy: { bar: "from-[#0f2440] to-[#1a3a5c]", iconBg: "bg-blue-50" },
  amber: { bar: "from-amber-500 to-amber-400", iconBg: "bg-amber-50" },
  green: { bar: "from-green-600 to-green-400", iconBg: "bg-green-50" },
  blue: { bar: "from-blue-600 to-blue-400", iconBg: "bg-blue-50" },
};

export function StatCard({
  label,
  value,
  sub,
  icon,
  color,
  delay = 0,
}: StatCardProps) {
  const c = colorMap[color];
  return (
    <div
      className="relative bg-white border border-border rounded-xl p-5 overflow-hidden hover:shadow-lg transition-shadow duration-200"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Top color bar */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r",
          c.bar,
        )}
      />

      {/* Icon */}
      <div
        className={cn(
          "absolute top-4 right-4 w-10 h-10 rounded-xl flex items-center justify-center text-lg",
          c.iconBg,
        )}
      >
        {icon}
      </div>

      <p className="text-xs font-medium text-muted-foreground mb-2">{label}</p>
      <p className="font-display text-[32px] leading-none text-foreground mb-1.5">
        {value}
      </p>
      <p
        className="text-xs text-muted-foreground"
        dangerouslySetInnerHTML={{ __html: sub }}
      />
    </div>
  );
}
