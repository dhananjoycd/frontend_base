import { UploadCloud } from "lucide-react";

import { EmptyState } from "@/components/feedback/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AssetMetadata } from "@/types/upload";

interface UploadShellProps {
  assets?: AssetMetadata[];
}

export function UploadShell({
  assets = [],
}: Readonly<UploadShellProps>): React.JSX.Element {
  return (
    <section className="grid gap-6">
      <PageHeader
        eyebrow="Optional Module"
        title="Upload integration shell"
        description="A neutral upload surface that can connect to Cloudinary or another asset provider later."
        actions={<StatusBadge tone="pending" label="Optional" />}
      />

      <Card>
        <CardHeader className="space-y-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary">
            <UploadCloud className="h-5 w-5" />
          </span>
          <CardTitle>Asset intake zone</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-7 text-muted-foreground">
            This shell is ready for signed upload flows, file previews, and provider-specific adapters.
          </p>
          <Button variant="outline">Choose file</Button>
        </CardContent>
      </Card>

      {assets.length === 0 ? (
        <EmptyState
          title="No uploaded assets yet"
          description="Project-specific media libraries can plug into this optional module without changing the core starter."
        />
      ) : null}
    </section>
  );
}
