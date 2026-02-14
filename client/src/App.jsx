import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
      </main>
      
      <footer className="py-10 border-t border-slate-100 text-center text-slate-400 text-sm">
        © 2026 LexGestion - Despacho de Gestión Administrativa.
      </footer>
    </div>
  );
}

export default App;