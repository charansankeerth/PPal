import React from "react";
import { Badge } from "@/src/components/ui/badge";
import { Task } from "@/src/lib/mockData";

interface TaskBadgeProps {
  status: Task['status'];
}

export function TaskBadge({ status }: TaskBadgeProps) {
  const variant = (
    status === 'Completed' ? 'success' :
    status === 'Overdue' ? 'critical' :
    status === 'Pending' ? 'warning' :
    'secondary'
  ) as "success" | "critical" | "warning" | "secondary";

  return (
    <Badge variant={variant} className="capitalize">
      {status}
    </Badge>
  );
}
