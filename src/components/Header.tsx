import { Link } from "@tanstack/react-router";
import { Activity, ChevronDown, Stethoscope, User2, FileText, BookOpen, HeartPulse, Video, MessageSquare, ShoppingBag } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

export function Header() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4 lg:pt-6">
      <div className="glass bg-slate-950/20 backdrop-blur-xl mx-auto flex max-w-7xl items-center justify-between rounded-[2rem] px-4 py-2 sm:px-8 shadow-2xl border border-white/10">
        <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.4)]">
            <Activity className="h-5 w-5 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-white">
            Aurora<span className="text-cyan-400">Med</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center md:flex">
          <NavigationMenu>
            <NavigationMenuList className="gap-2">
              {/* Beranda */}
              <NavigationMenuItem>
                <Link to="/" className={cn(
                  navigationMenuTriggerStyle(), 
                  "bg-transparent text-white/70 hover:text-white hover:bg-white/10 transition-all rounded-full px-5 font-semibold",
                  "[&[data-active]]:text-white [&[data-active]]:bg-blue-500/20 [&[data-active]]:shadow-[inset_0_0_12px_rgba(56,189,248,0.2)]"
                )}>
                  Beranda
                </Link>
              </NavigationMenuItem>

              {/* Pelayanan Kesehatan Dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent text-white/70 hover:text-white hover:bg-white/10 data-[state=open]:bg-blue-500/20 rounded-full px-5 font-semibold">
                  Pelayanan Kesehatan
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-5 md:w-[500px] md:grid-cols-2 lg:w-[600px] glass-strong rounded-3xl">
                    <ListItem to="/konsul" title="Konsultasi Dokter" icon={<Stethoscope className="h-4 w-4" />}>
                      Konsultasi langsung dengan dokter spesialis atau AI medis 24/7.
                    </ListItem>
                    <ListItem to="/twin" title="Health Twin 3D" icon={<User2 className="h-4 w-4" />}>
                      Visualisasi anatomi tubuh Anda dalam format 3D holografik.
                    </ListItem>
                    <ListItem to="/resep" title="Resep Digital" icon={<FileText className="h-4 w-4" />}>
                      Kelola resep obat Anda dengan aman dan terintegrasi sistem.
                    </ListItem>
                    <ListItem to="/cek-jantung" title="Cek Jantung" icon={<HeartPulse className="h-4 w-4" />}>
                      Pantau detak jantung real-time terhubung langsung dari HP Anda.
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Edukasi Kesehatan Dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent text-white/70 hover:text-white hover:bg-white/10 data-[state=open]:bg-blue-500/20 rounded-full px-5 font-semibold">
                  Edukasi Kesehatan
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-5 md:w-[500px] md:grid-cols-2 lg:w-[600px] glass-strong rounded-3xl">
                    <ListItem to="/" title="Artikel Kesehatan" icon={<BookOpen className="h-4 w-4" />}>
                      Kumpulan riset dan artikel medis terpercaya untuk Anda.
                    </ListItem>
                    <ListItem to="/" title="Tips Hidup Sehat" icon={<HeartPulse className="h-4 w-4" />}>
                      Panduan nutrisi dan pola hidup sehat harian.
                    </ListItem>
                    <ListItem to="/" title="Video Edukasi" icon={<Video className="h-4 w-4" />}>
                      Konten visual interaktif mengenai pencegahan penyakit.
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Chatbot AI */}
              <NavigationMenuItem>
                <Link to="/konsul" className={cn(navigationMenuTriggerStyle(), "bg-transparent text-white/70 hover:text-white hover:bg-white/10 rounded-full px-5 font-semibold")}>
                  Chatbot AI
                </Link>
              </NavigationMenuItem>

              {/* Apotekin */}
              <NavigationMenuItem>
                <Link to="/marketplace" className={cn(navigationMenuTriggerStyle(), "bg-transparent text-white/70 hover:text-white hover:bg-white/10 rounded-full px-5 font-semibold")}>
                  Apotekin
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        <Link
          to="/konsul"
          className="hidden md:flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(34,211,238,0.3)] transition-all hover:scale-105 active:scale-95 hover:shadow-[0_8px_25px_rgba(34,211,238,0.5)]"
        >
          Mulai Sekarang
        </Link>

        {/* Mobile menu trigger - briefly simplified as requested navigation is complex for mobile without a sheet */}
        <div className="md:hidden flex items-center gap-2">
           <Link to="/marketplace" className="p-2 text-white/70"><ShoppingBag className="h-5 w-5" /></Link>
           <button className="p-2 text-white/70"><Activity className="h-5 w-5" /></button>
        </div>
      </div>
    </header>
  );
}

function ListItem({ className, title, children, icon, to, ...props }: any) {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          to={to}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-white/5 hover:text-accent-foreground focus:bg-white/5 focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="flex items-center gap-2 text-sm font-bold leading-none text-white">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-500/10 text-blue-400">
              {icon}
            </div>
            {title}
          </div>
          <p className="line-clamp-2 text-xs leading-snug text-white/50">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
