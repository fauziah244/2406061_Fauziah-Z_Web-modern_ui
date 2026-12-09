import Link from "next/link";
import Image from "next/image";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Award,
  Check,
  Coffee,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  type LucideIcon,
} from "lucide-react";

const PRODUCT_NAME = "Kopi Nusantara Senja";
const UMKM_NAME = "UMKM Kopi Senja";
const PRICE = "Rp55.000";

type Feature = { icon: LucideIcon; title: string; desc: string };
type Testimonial = { name: string; role: string; text: string };

const features: Feature[] = [
  {
    icon: Leaf,
    title: "Bahan Lokal Pilihan",
    desc: "Biji kopi arabika petik tangan dari perkebunan petani lokal, dipanggang segar tiap minggu.",
  },
  {
    icon: Award,
    title: "Produksi UMKM",
    desc: "Dibuat langsung oleh UMKM Kopi Senja dengan resep turun-temurun dan kualitas terjaga.",
  },
  {
    icon: ShieldCheck,
    title: "Higienis & Halal",
    desc: "Proses produksi bersih, tanpa bahan pengawet, dan produk bersertifikat halal.",
  },
  {
    icon: Truck,
    title: "Pengiriman Cepat",
    desc: "Pengiriman seluruh Indonesia, gratis ongkir untuk pembelian di atas Rp100.000.",
  },
];

const testimonials: Testimonial[] = [
  {
    name: "Rina Wijaya",
    role: "Pemilik Kedai Kopi, Bandung",
    text: "Rasa kopinya konsisten dan wangi. Pelanggan kedai saya suka, banyak yang tanya beli.",
  },
  {
    name: "Budi Santoso",
    role: "Reseller UMKM, Yogyakarta",
    text: "Kerja sama dengan UMKM Kopi Senja mudah. Kualitas bagus, harga grosir bersahabat.",
  },
  {
    name: "Siti Aminah",
    role: "Ibu Rumah Tangga, Surabaya",
    text: "Kopi sarapan favorit keluarga. Kemasan praktis dan tahan lama di lemari.",
  },
];

const stats = [
  { value: "500+", label: "Pelanggan Puas" },
  { value: "4.9", label: "Rating Produk" },
  { value: "100%", label: "Bahan Lokal" },
  { value: "24/7", label: "Layanan Pelanggan" },
];

const perks = [
  "Arabika pilihan ketinggian 800 mdpl",
  "Pemanggangan segar & aroma kuat",
  "Kemasan standing pouch 200 g",
  "Cocok untuk kopi susu, Americano & espresso",
];

type MenuItem = {
  name: string;
  desc: string;
  price: string;
  tags: string[];
  image: string;
};

const menuMakanan: MenuItem[] = [
  {
    name: "Croissant Mentega",
    desc: "Croissant renyah berlapis mentega, cocok untuk sarapan atau snack sore.",
    price: "Rp18.000",
    tags: ["Sarapan", "Mentega"],
    image: "/menu/croissant.svg",
  },
  {
    name: "Donat Cokelat",
    desc: "Donat lembut dengan selai cokelat dan topping manis di atasnya.",
    price: "Rp12.000",
    tags: ["Dessert", "Cokelat"],
    image: "/menu/donat.svg",
  },
  {
    name: "Roti Bakar Selai",
    desc: "Roti tawar panggang dengan selai segar dan irisan buah.",
    price: "Rp15.000",
    tags: ["Sarapan", "Selai"],
    image: "/menu/roti-bakar.svg",
  },
  {
    name: "Kue Basah Nusantara",
    desc: "Kue tradisional isi gula merah, tekstur lembut dan wangi pandan.",
    price: "Rp10.000",
    tags: ["Tradisional", "Halal"],
    image: "/menu/kue-basah.svg",
  },
];

const menuMinuman: MenuItem[] = [
  {
    name: "Kopi Nusantara Senja",
    desc: "Kopi arabika hitam pekat, wangi dan tidak pahit berlebihan.",
    price: "Rp22.000",
    tags: ["Kopi", "Panas"],
    image: "/menu/kopi-nusantara.svg",
  },
  {
    name: "Kopi Susu Gula Aren",
    desc: "Perpaduan kopi arabika dengan susu segar dan gula aren asli.",
    price: "Rp25.000",
    tags: ["Kopi", "Susu"],
    image: "/menu/kopi-susu.svg",
  },
  {
    name: "Americano",
    desc: "Espresso encer dengan air panas, rasa kopi murni yang bersih.",
    price: "Rp20.000",
    tags: ["Kopi", "Hitam"],
    image: "/menu/americano.svg",
  },
  {
    name: "Es Kopi Susu",
    desc: "Kopi susu dingin dengan es batu, segar untuk cuaca panas.",
    price: "Rp24.000",
    tags: ["Kopi", "Dingin"],
    image: "/menu/es-kopi-susu.svg",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden selection:bg-amber-500/30">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#f59e0b" />

      <header className="relative z-10 border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="#" className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <span>
              KopiSenja<span className="text-amber-400">.id</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-400">
            <Link href="#produk" className="hover:text-slate-100 transition-colors">
              Produk
            </Link>
            <Link href="#keunggulan" className="hover:text-slate-100 transition-colors">
              Keunggulan
            </Link>
            <Link href="#menu-makanan" className="hover:text-slate-100 transition-colors">
              Menu Makanan
            </Link>
            <Link href="#menu-minuman" className="hover:text-slate-100 transition-colors">
              Menu Minuman
            </Link>
            <Link href="#testimoni" className="hover:text-slate-100 transition-colors">
              Testimoni
            </Link>
            <Link href="#umkm" className="hover:text-slate-100 transition-colors">
              Tentang UMKM
            </Link>
          </nav>
          <Link href="#produk" className={cn(buttonVariants({ size: "sm" }), "bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold")}>
            <MessageCircle className="w-4 h-4 mr-2" />
            Pesan Sekarang
          </Link>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-20 space-y-24">
        <section className="text-center max-w-2xl mx-auto space-y-6">
          <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-400">
            <Sparkles className="w-3 h-3 mr-1" />
            Produk Unggulan {UMKM_NAME}
          </Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-linear-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Rasakan Cita Rasa Nusantara dalam Setiap Seduhan Kopi
          </h1>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            {PRODUCT_NAME} — kopi arabika premium buatan {UMKM_NAME}. Biji pilihan dipanggang segar,
            kemasan praktis, dan harga ramah untuk konsumen maupun reseller.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="#produk" className={cn(buttonVariants({ size: "lg" }), "bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold")}>
              Lihat Produk
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            <Link href="#umkm" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800")}>
              Kenali UMKM Kami
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
            {stats.map((s) => (
              <div key={s.label} className="rounded-lg border border-slate-800 bg-slate-900/50 px-4 py-3">
                <div className="text-2xl font-bold text-amber-400">{s.value}</div>
                <div className="text-xs text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="produk" className="scroll-mt-24">
          <AnimatedCard>
            <Card className="bg-slate-900/70 border-slate-800 text-slate-100 hover:border-amber-500/50 transition-colors">
              <div className="grid md:grid-cols-2 gap-8 p-6">
                <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-950/50 p-10 min-h-70">
                  <div className="w-24 h-24 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
                    <Coffee className="w-12 h-12 text-amber-400" />
                  </div>
                  <Badge variant="outline" className="border-amber-500/30 text-amber-400">
                    <Star className="w-3 h-3 mr-1 fill-amber-400 text-amber-400" />
                    Best Seller
                  </Badge>
                </div>
                <div className="flex flex-col justify-center space-y-4">
                  <CardHeader className="p-0">
                    <CardTitle className="text-2xl">{PRODUCT_NAME}</CardTitle>
                    <CardDescription className="text-slate-400">
                      Kopi arabika 200 g, sangrai sedang, kemasan standing pouch. Aroma wangi, rasa seimbang,
                      cocok untuk harian maupun hadiah.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <ul className="space-y-2 text-sm text-slate-300">
                      {perks.map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="p-0 flex-wrap gap-3">
                    <div className="text-3xl font-bold text-amber-400 mr-auto">{PRICE}</div>
                    <Link href="#menu-minuman" scroll className={cn(buttonVariants(), "bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold")}>
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Pesan Sekarang
                    </Link>
                  </CardFooter>
                </div>
              </div>
            </Card>
          </AnimatedCard>
        </section>

        <section id="keunggulan" className="space-y-6 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl font-bold text-slate-100">Keunggulan Produk</h2>
            <p className="text-slate-400 text-sm">Mengapa {PRODUCT_NAME} dipilih pelanggan dan reseller UMKM.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <AnimatedCard key={item.title} delay={idx * 0.1}>
                  <Card className="bg-slate-900/70 border-slate-800 text-slate-100 h-full hover:border-amber-500/50 transition-colors">
                    <CardHeader>
                      <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-3">
                        <IconComponent className="w-5 h-5 text-amber-400" />
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <CardDescription className="text-slate-400 text-sm">{item.desc}</CardDescription>
                    </CardHeader>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </section>

        <section id="menu-makanan" className="space-y-6 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl font-bold text-slate-100">Menu Makanan</h2>
            <p className="text-slate-400 text-sm">Pilihan makanan ringan & hidangan khas yang menemani kopi Anda.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuMakanan.map((item, idx) => (
              <AnimatedCard key={item.name} delay={idx * 0.1}>
                <Card className="bg-slate-900/70 border-slate-800 text-slate-100 h-full flex flex-col overflow-hidden hover:border-amber-500/50 transition-colors">
                  <div className="relative aspect-4/3 w-full bg-slate-950">
                    <Image src={item.image} alt={item.name} fill unoptimized sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    <CardDescription className="text-slate-400 text-sm">{item.desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <Badge key={t} variant="outline" className="border-slate-700 text-slate-300 text-xs">{t}</Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="mt-auto">
                    <span className="text-base font-semibold text-amber-400 mr-auto">{item.price}</span>
                    <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold">Pesan</Button>
                  </CardFooter>
                </Card>
              </AnimatedCard>
            ))}
          </div>
        </section>

        <section id="menu-minuman" className="space-y-6 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl font-bold text-slate-100">Menu Minuman</h2>
            <p className="text-slate-400 text-sm">Kopi & minuman pilihan yang menemani hari Anda.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuMinuman.map((item, idx) => (
              <AnimatedCard key={item.name} delay={idx * 0.1}>
                <Card className="bg-slate-900/70 border-slate-800 text-slate-100 h-full flex flex-col overflow-hidden hover:border-amber-500/50 transition-colors">
                  <div className="relative aspect-4/3 w-full bg-slate-950">
                    <Image src={item.image} alt={item.name} fill unoptimized sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    <CardDescription className="text-slate-400 text-sm">{item.desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <Badge key={t} variant="outline" className="border-slate-700 text-slate-300 text-xs">{t}</Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="mt-auto">
                    <span className="text-base font-semibold text-amber-400 mr-auto">{item.price}</span>
                    <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold">Pesan</Button>
                  </CardFooter>
                </Card>
              </AnimatedCard>
            ))}
          </div>
        </section>

        <section id="testimoni" className="space-y-6 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl font-bold text-slate-100">Kata Pelanggan</h2>
            <p className="text-slate-400 text-sm">Pengalaman nyata pembeli dan mitra reseller kami.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <AnimatedCard key={t.name} delay={idx * 0.1}>
                <Card className="bg-slate-900/70 border-slate-800 text-slate-100 h-full">
                  <CardHeader>
                    <div className="flex gap-1 text-amber-400">
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300 text-sm leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                  </CardContent>
                  <CardFooter className="flex flex-col items-start gap-0">
                    <span className="font-semibold text-slate-100">{t.name}</span>
                    <span className="text-xs text-slate-400">{t.role}</span>
                  </CardFooter>
                </Card>
              </AnimatedCard>
            ))}
          </div>
        </section>

        <section id="umkm" className="scroll-mt-24">
          <Card className="bg-slate-900/70 border-slate-800 text-slate-100">
            <CardContent className="p-8 md:p-10 space-y-4 text-center max-w-3xl mx-auto">
              <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-400">
                Tentang UMKM
              </Badge>
              <h2 className="text-2xl font-bold text-slate-100">Didukung oleh {UMKM_NAME}</h2>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                {UMKM_NAME} adalah usaha mikro kecil menengah lokal yang bergerak di bidang pengolahan kopi.
                Kami mengutamakan petani lokal, proses produksi yang higienis, dan kemasan ramah lingkungan.
                Setiap pembelian mendukung pemberdayaan ekonomi masyarakat.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="rounded-2xl border border-amber-500/30 bg-linear-to-b from-amber-500/10 to-slate-900/50 p-10 text-center space-y-5">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-100">Siap Menikmati Kopi Terbaik dari UMKM Nusantara?</h2>
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">
            Pesan {PRODUCT_NAME} sekarang. Cocok untuk konsumen, reseller, maupun hadiah.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="#menu-makanan" scroll className={cn(buttonVariants({ size: "lg" }), "bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold")}>
              <MessageCircle className="w-4 h-4 mr-2" />
              Lihat Menu Makanan
            </Link>
            <Link href="#menu-minuman" scroll className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800")}>
              <Phone className="w-4 h-4 mr-2" />
              Lihat Menu Minuman
            </Link>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-slate-800/80 mt-20">
        <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div className="space-y-2">
            <div className="font-bold text-lg">
              KopiSenja<span className="text-amber-400">.id</span>
            </div>
            <p className="text-slate-400">{PRODUCT_NAME} — produk unggulan {UMKM_NAME}.</p>
          </div>
          <div className="space-y-2 text-slate-400">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400" /> halo@kopisenja.id
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-400" /> +62 812-0000-0000
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" /> Jawa Timur, Indonesia
            </div>
          </div>
          <div className="space-y-2 text-slate-400">
            <Link href="#produk" className="block hover:text-slate-100 transition-colors">Produk</Link>
            <Link href="#keunggulan" className="block hover:text-slate-100 transition-colors">Keunggulan</Link>
            <Link href="#menu-makanan" className="block hover:text-slate-100 transition-colors">Menu Makanan</Link>
            <Link href="#menu-minuman" className="block hover:text-slate-100 transition-colors">Menu Minuman</Link>
            <Link href="#testimoni" className="block hover:text-slate-100 transition-colors">Testimoni</Link>
            <Link href="#umkm" className="block hover:text-slate-100 transition-colors">Tentang UMKM</Link>
          </div>
        </div>
        <div className="border-t border-slate-800/80 py-4 text-center text-xs text-slate-500">
          &copy; 2026 {UMKM_NAME}. Semua hak dilindungi.
        </div>
      </footer>
    </div>
  );
}
