export default function Hero() {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
          Gestión Administrativa <br />
          <span className="text-blue-600">Digital y Transparente</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
          Optimizamos los procesos de tu empresa con tecnología de vanguardia. 
          Control total de tus expedientes, facturación y trámites en un solo lugar.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition">
            Solicitar Auditoría
          </button>
          <button className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-lg font-bold hover:bg-slate-50 transition">
            Ver Módulos CRM
          </button>
        </div>
      </div>
    </section>
  );
}