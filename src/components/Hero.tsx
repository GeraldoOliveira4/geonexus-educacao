import Link from "next/link";
import Navbar from "./Navbar";
export default function Hero() {
  return (
    <main className="relative min-h-screen overflow-hidden text-white">
        <Navbar />

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero-background.png')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-950/70" />

      {/* Conteúdo */}
      <section className="relative z-10 flex min-h-screen items-center pt-24">
        <div className="mx-auto max-w-7xl px-8">

          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            Diagnóstico Inteligente • IA • Estratégia Educacional para Instituições de Ensino
          </span>

          <h1 className="mt-10 max-w-4xl text-6xl font-bold leading-tight">
            Descubra o potencial
            <br />
            da sua instituição de ensino.
          </h1>

          <p className="mt-8 max-w-2xl text-2xl text-slate-200">
            Decisões mais inteligentes.
            <br />
            Escolas mais fortes.
          </p>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            O GeoNexus Educação combina Inteligência Territorial,
Inteligência Artificial e estratégia institucional para
transformar dados em decisões, fortalecer sua marca e ampliar
a captação de alunos.
          </p>

          <div className="mt-10 flex gap-4">
            <button className="rounded-xl bg-cyan-500 px-6 py-4 font-semibold text-slate-950 hover:bg-cyan-400 transition">
              Iniciar Diagnóstico Inteligente
            </button>

            <Link
  href="/plataforma"
  className="rounded-xl border border-white/30 px-6 py-4 font-semibold hover:bg-white/10 transition"
>
  Conhecer a Plataforma
</Link>
          </div> 
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-300">
  <span>✓ Leva menos de 3 minutos</span>
  <span>✓ Diagnóstico personalizado</span>
  <span>✓ Sem compromisso</span>
</div>

        </div>
      </section>

    </main>
  );
}