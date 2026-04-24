import { EmptyState } from "@/components/feedback/empty-state";

interface ChartEmptyProps {
  title?: string;
  description?: string;
}

export function ChartEmpty({
  title = "No chart data available",
  description = "Use this shell when analytics data is not connected, filtered, or temporarily unavailable.",
}: Readonly<ChartEmptyProps>): React.JSX.Element {
  return <EmptyState title={title} description={description} />;
}
