export default function AboutPage(): React.JSX.Element {
  return (
    <section className="container max-w-4xl py-16 md:py-24">
      <div className="space-y-6 rounded-[2rem] border border-border bg-card/90 p-8 shadow-sm md:p-10">
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
          About
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight">
          Framework-first by design.
        </h1>
        <p className="text-base leading-8 text-muted-foreground">
          This starter is structured to solve repeated frontend setup work across many
          app categories. The goal is to establish reusable layouts, contracts, and
          composition patterns before deeper feature modules are added.
        </p>
      </div>
    </section>
  );
}
