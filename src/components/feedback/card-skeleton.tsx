import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function CardSkeleton(): React.JSX.Element {
  return (
    <Card>
      <CardHeader className="space-y-3">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-9 w-40" />
      </CardHeader>
      <CardContent className="space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
      </CardContent>
    </Card>
  );
}
