import { ChevronLeft, ChevronRight } from "lucide-react";

import type { PaginationMeta } from "@/types/api";
import { Button } from "@/components/ui/button";

interface TablePaginationProps {
  meta: PaginationMeta;
}

export function TablePagination({
  meta,
}: Readonly<TablePaginationProps>): React.JSX.Element {
  return (
    <div className="flex flex-col gap-3 rounded-[2rem] border border-border bg-card/90 p-4 text-sm text-muted-foreground shadow-sm md:flex-row md:items-center md:justify-between">
      <p>
        Page {meta.page} of {meta.totalPages} with {meta.totalItems} total items
      </p>
      <div className="flex items-center gap-2">
        <Button type="button" variant="outline" size="sm" disabled={meta.page <= 1}>
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={meta.page >= meta.totalPages}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
