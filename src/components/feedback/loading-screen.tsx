import { Loader2 } from "lucide-react";

interface LoadingScreenProps {
  title?: string;
  description?: string;
}

export function LoadingScreen({
  title = "Loading workspace",
  description = "Preparing the interface and its shared state boundaries.",
}: Readonly<LoadingScreenProps>): React.JSX.Element {
  return (
    <main className="container flex min-h-screen items-center justify-center py-16">
      <div className="flex max-w-md flex-col items-center gap-4 rounded-[2rem] border border-border bg-card/90 p-8 text-center shadow-sm">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
          <Loader2 className="h-6 w-6 animate-spin text-foreground" />
        </span>
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="text-sm leading-7 text-muted-foreground">{description}</p>
        </div>
      </div>
    </main>
  );
}
