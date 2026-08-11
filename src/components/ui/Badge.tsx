import { cn } from "@/lib/utils";

type Tone =
  | "neutral"
  | "success"
  | "warning"
  | "danger"
  | "accent"
  | "violet"
  | "cyan"
  | "dark";

const tones: Record<Tone, string> = {
  neutral: "bg-[#f3f4f6] text-muted",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  accent: "bg-accent-soft text-accent",
  violet: "bg-[#efeaff] text-[#6d28d9]",
  cyan: "bg-[#e6fbff] text-[#0e7490]",
  dark: "bg-primary text-white",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function StatusPill({
  status,
}: {
  status: "under_review" | "awaiting_approval" | "approved" | "draft" | "closed";
}) {
  const map = {
    draft: { label: "Draft", tone: "neutral" as const },
    under_review: { label: "Under Review", tone: "accent" as const },
    awaiting_approval: { label: "Awaiting Approval", tone: "warning" as const },
    approved: { label: "Approved", tone: "success" as const },
    closed: { label: "Closed", tone: "neutral" as const },
  };
  const item = map[status];
  return <Badge tone={item.tone}>{item.label}</Badge>;
}

export function RiskBadge({ level }: { level: "low" | "medium" | "high" }) {
  const map = {
    low: { label: "Low Risk", tone: "success" as const },
    medium: { label: "Medium Risk", tone: "warning" as const },
    high: { label: "High Risk", tone: "danger" as const },
  };
  return <Badge tone={map[level].tone}>{map[level].label}</Badge>;
}
