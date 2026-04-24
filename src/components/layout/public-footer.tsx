export function PublicFooter(): React.JSX.Element {
  return (
    <footer className="border-t border-border/80 bg-background/95">
      <div className="container flex flex-col gap-3 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>Reusable frontend foundation for future product builds.</p>
        <p>Neutral by default, ready to extend.</p>
      </div>
    </footer>
  );
}
