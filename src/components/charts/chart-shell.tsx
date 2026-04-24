import type { ReactNode } from "react";

import { SectionHeader } from "@/components/shared/section-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface ChartShellProps {
  title: string;
  description?: string;
  action?: ReactNode;
  children?: ReactNode;
}

export function ChartShell({
  title,
  description,
  action,
  children,
}: Readonly<ChartShellProps>): React.JSX.Element {
  return (
    <Card>
      <CardHeader>
        <SectionHeader title={title} description={description} action={action} />
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
