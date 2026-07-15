export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">

        {/* Logo */}
        <div className="text-2xl font-bold tracking-wide text-white">
          Geo<span className="text-cyan-400">Nexus</span>
          <span className="ml-2 text-base font-normal text-slate-300">
            Educação
          </span>
        </div>

        {/* Menu */}
        <nav className="hidden md:flex items-center gap-8 text-slate-200">

          <a href="#" className="hover:text-cyan-400 transition">
            Plataforma
          </a>

          <a href="#" className="hover:text-cyan-400 transition">
            Soluções
          </a>

          <a href="#" className="hover:text-cyan-400 transition">
            Como funciona
          </a>

          <a href="#" className="hover:text-cyan-400 transition">
            Contato
          </a>

        </nav>

        {/* Botão */}

        <button className="rounded-xl border border-cyan-400 px-5 py-3 text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950">
          Solicitar Demonstração
        </button>

      </div>
    </header>
  );
}