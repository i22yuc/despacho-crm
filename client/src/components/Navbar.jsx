export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-blue-700">Lex<span className="text-slate-800">Gestion</span></span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-blue-600 transition">Inicio</a>
            <a href="#" className="hover:text-blue-600 transition">Servicios</a>
            <a href="#" className="hover:text-blue-600 transition">Nosotros</a>
          </div>
          <div>
            <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition">
              Acceso CRM
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}