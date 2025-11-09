import { Badge } from "@/components/ui/badge";
import { UserRole } from "@/contexts/AuthContext";

type OrderStatus = "WIP" | "DONE" | "HOLD" | "SCRAP";
type ScanStatus = "START" | "END" | "SCRAP";
type StatusType = OrderStatus | ScanStatus | UserRole;

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const getVariant = (s: StatusType): string => {
    switch (s) {
      case "WIP":
      case "START":
      case "SUPERVISOR":
        return "bg-primary/10 text-primary border-primary/20";
      case "DONE":
      case "END":
      case "MANAGER":
        return "bg-success/10 text-success border-success/20";
      case "HOLD":
        return "bg-warning/10 text-warning border-warning/20";
      case "SCRAP":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "OPERATOR":
        return "bg-muted text-muted-foreground border-border";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  return (
    <Badge variant="outline" className={`${getVariant(status)} ${className}`}>
      {status}
    </Badge>
  );
}
