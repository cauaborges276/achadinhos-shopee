import { ShoppingBag, Sparkles } from "lucide-react";

export function StoreHeader() {
  return (
    <header className="relative overflow-hidden border-b border-primary/10 bg-[var(--gradient-header)]">
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-24 size-56 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-8 pt-7 sm:px-8 sm:pb-10 sm:pt-9">
        <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
          <Sparkles aria-hidden="true" className="size-4" />
          <span>Curadoria de achadinhos</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-brand sm:size-16">
            <ShoppingBag aria-hidden="true" className="size-7 sm:size-8" strokeWidth={2.2} />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-[2rem] font-bold leading-none tracking-[-0.035em] text-foreground sm:text-5xl">
              Achadinhos <span className="text-primary">de Moda</span>
            </h1>
          </div>
        </div>
        <p className="mt-5 max-w-md text-base font-medium leading-relaxed text-muted-foreground sm:text-lg">
          Os produtos mais vendidos, selecionados pra você
        </p>
      </div>
    </header>
  );
}
