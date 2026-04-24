import Link from "next/link";
import { ShieldAlert } from "lucide-react";

import { routesConfig } from "@/config/routes";
import { Button } from "@/components/ui/button";

interface UnauthorizedStateProps {
  title?: string;
  description?: string;
}

export function UnauthorizedState({
  title = "You do not have access to this area.",
  description = "Use this state when frontend guards or permission checks block a route or action.",
}: Readonly<UnauthorizedStateProps>): React.JSX.Element {
  return (
    <div className="flex max-w-xl flex-col items-center gap-4 rounded-[2rem] border border-border bg-card/90 p-8 text-center shadow-sm md:p-10">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
        <ShieldAlert className="h-6 w-6 text-foreground" />
      </span>
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </div>
      <Button asChild variant="outline">
        <Link href={routesConfig.public.home}>Return Home</Link>
      </Button>
    </div>
  );
}
