export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <section className="w-full max-w-xl border-2 border-ink bg-ink shadow-window">
        <header className="flex items-center justify-between border-b-2 border-ink bg-pink px-3 py-1.5 text-[0.62rem] uppercase tracking-[2px] text-ink">
          <span>tinta://inicio</span>
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2 bg-ink" />
            <span className="size-2 bg-ink" />
            <span className="size-2 bg-ink" />
          </span>
        </header>

        <div className="flex flex-col gap-6 px-8 py-12 sm:px-12">
          <p className="text-sm text-cyan">&gt; bienvenida_</p>
          <h1 className="font-display text-5xl font-black tracking-wider text-pink">
            TINTA
          </h1>
          <p className="text-text">
            Lee manga y webtoons en scroll vertical, y publica tus propias
            historias capítulo a capítulo.
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="border border-pink bg-pink/10 px-5 py-2.5 text-xs uppercase tracking-[2px] text-pink">
              Leer
            </span>
            <span className="border border-cyan bg-cyan/10 px-5 py-2.5 text-xs uppercase tracking-[2px] text-cyan">
              Crear
            </span>
          </div>
          <p className="text-xs uppercase tracking-[2px] text-muted">
            En construcción
          </p>
        </div>
      </section>
    </main>
  );
}
