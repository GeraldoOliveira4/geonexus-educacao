export default function ModuleGrid() {
  return (
    <section className="mx-auto max-w-7xl px-8 py-24">
      <div className="mb-8 text-sm text-slate-400">
  <a
    href="/"
    className="hover:text-cyan-300 transition"
  >
    Home
  </a>

  <span className="mx-2">›</span>

  <span className="text-cyan-300">
    Plataforma
  </span>
</div>

      <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
        Plataforma GeoNexus Educação
      </span>

      <h1 className="mt-8 text-5xl font-bold">
        Inteligência Territorial para Instituições de Ensino
      </h1>

      <p className="mt-6 max-w-4xl text-xl text-slate-300 leading-relaxed">
  Uma plataforma integrada que utiliza Inteligência Territorial,
  Inteligência Artificial e análise estratégica para apoiar
  escolas, cursos, faculdades e instituições de ensino na tomada
  de decisões mais inteligentes.
</p>

<p className="mt-4 text-lg text-cyan-300">
  Do diagnóstico territorial ao planejamento estratégico,
  tudo em um único ambiente.
</p>

      <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

        <div className="rounded-2xl border border-cyan-500 bg-slate-900 p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-cyan-500/20">

  <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
    DISPONÍVEL
  </span>

  <h2 className="mt-5 text-2xl font-bold">
    🗺️ GeoInsight
  </h2>

  <p className="mt-4 text-slate-300">
    Descubra onde estão seus futuros alunos utilizando Inteligência Territorial,
    análise espacial e recomendações estratégicas geradas por IA.
  </p>

  <ul className="mt-6 space-y-2 text-sm text-slate-300">
    <li>✓ Área de influência da instituição</li>
    <li>✓ Perfil demográfico do território</li>
    <li>✓ Concorrência educacional</li>
    <li>✓ Recomendações inteligentes</li>
  </ul>

  <a
    href="/geoinsight"
    className="mt-8 inline-flex rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
  >
    Explorar módulo →
  </a>

</div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8 hover:border-cyan-400 transition">
          <h2 className="text-2xl font-semibold">🤖 IA Studio</h2>
          <p className="mt-4 text-slate-300">
            Gere campanhas, roteiros, posts e vídeos com IA.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8 hover:border-cyan-400 transition">
          <h2 className="text-2xl font-semibold">🎓 DNA Pedagógico</h2>
          <p className="mt-4 text-slate-300">
            Comunicação alinhada à identidade pedagógica da instituição.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8 hover:border-cyan-400 transition">
          <h2 className="text-2xl font-semibold">📈 Captação 360</h2>
          <p className="mt-4 text-slate-300">
            Estratégias para ampliar a captação e retenção de alunos.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8 hover:border-cyan-400 transition">
          <h2 className="text-2xl font-semibold">📊 Analytics</h2>
          <p className="mt-4 text-slate-300">
            Indicadores inteligentes para apoiar decisões da gestão.
          </p>
        </div>

       <div className="rounded-2xl border border-cyan-500/40 bg-gradient-to-br from-cyan-500/10 to-slate-900 p-8">

  <span className="inline-block rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-semibold text-cyan-300">
    VISÃO DE EVOLUÇÃO
  </span>

  <h2 className="mt-5 text-2xl font-bold text-white">
    🚀 Roadmap GeoNexus
  </h2>

  <p className="mt-4 text-slate-300">
    O GeoNexus evolui continuamente para oferecer uma plataforma
    cada vez mais completa de Inteligência Territorial aplicada à Educação.
  </p>

  <ul className="mt-8 space-y-3 text-slate-300">

    <li>🟢 GeoInsight</li>

    <li>🟢 Plataforma Institucional</li>

    <li>🟡 IA Studio</li>

    <li>🟡 Analytics</li>

    <li>🟠 DNA Pedagógico</li>

    <li>⚪ Captação 360</li>

  </ul>

  <div className="mt-8 rounded-xl border border-cyan-500/20 bg-slate-900/60 p-4">

    <p className="text-sm text-cyan-300 font-semibold">
      Próxima grande atualização
    </p>

    <p className="mt-2 text-sm text-slate-300">
      Lançamento do módulo <strong>GeoInsight</strong> com mapa interativo,
      análise territorial e recomendações inteligentes.
    </p>

  </div>

</div>

      </div>

    </section>
  );
}