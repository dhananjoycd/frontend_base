import { UnauthorizedState } from "@/components/feedback/unauthorized-state";

export default function UnauthorizedPage(): React.JSX.Element {
  return (
    <main className="container flex min-h-screen items-center justify-center py-16">
      <UnauthorizedState />
    </main>
  );
}
