import type { ReactNode } from "react";

import { EmptyState } from "@/components/feedback/empty-state";
import { cn } from "@/lib/utils/cn";

interface DataTableProps {
  headers: string[];
  rows?: ReactNode[][];
  caption?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}

export function DataTable({
  headers,
  rows = [],
  caption,
  emptyTitle = "No rows available",
  emptyDescription = "This table shell is ready to receive real data in a future module.",
  className,
}: Readonly<DataTableProps>): React.JSX.Element {
  if (rows.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        className={className}
      />
    );
  }

  return (
    <div className={cn("overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm", className)}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <thead className="bg-secondary/60 text-muted-foreground">
            <tr>
              {headers.map((header) => (
                <th key={header} className="px-5 py-4 font-medium">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-t border-border">
                {row.map((cell, cellIndex) => (
                  <td key={`${rowIndex}-${cellIndex}`} className="px-5 py-4 align-top text-foreground">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
