import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mx-auto mt-32 max-w-7xl px-4 pb-20">
      <div className="glass-strong rounded-[3rem] p-10 md:p-16 border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
        
        <div className="grid gap-12 md:grid-cols-4 relative z-10">
          <div className="col-span-1 md:col-span-2">
            <p className="font-display text-3xl font-bold text-gradient inline-block">AuroraMed</p>
            <p className="mt-6 text-slate-400 max-w-md leading-relaxed">
              Platform kesehatan terintegrasi pertama di dunia yang menggabungkan AI Diagnosis, Marketplace Farmasi, dan Digital Health Twin dalam satu ekosistem holografik.
            </p>
            <div className="mt-8 flex gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-500/20 transition-colors cursor-pointer" />
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">Layanan</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/marketplace" className="hover:text-blue-400">Apotek Digital</Link></li>
              <li><Link to="/konsul" className="hover:text-blue-400">Konsultasi AI</Link></li>
              <li><Link to="/twin" className="hover:text-blue-400">Health Twin 3D</Link></li>
              <li><Link to="/resep" className="hover:text-blue-400">Resep Digital</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">Perusahaan</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li>Tentang Kami</li>
              <li>Karir</li>
              <li>Kebijakan Privasi</li>
              <li>Syarat & Ketentuan</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} AuroraMed International. Seluruh hak cipta dilindungi.</p>
          <p className="px-4 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
            ⚠️ Disclaimer: Bukan pengganti saran medis profesional dari dokter berlisensi.
          </p>
        </div>
      </div>
    </footer>
  );
}
