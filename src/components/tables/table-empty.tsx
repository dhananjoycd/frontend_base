import { EmptyState } from "@/components/feedback/empty-state";

interface TableEmptyProps {
  title?: string;
  description?: string;
}

export function TableEmpty({
  title = "No table data available",
  description = "This placeholder can represent empty search results, no records, or filtered-out data.",
}: Readonly<TableEmptyProps>): React.JSX.Element {
  return <EmptyState title={title} description={description} />;
}
