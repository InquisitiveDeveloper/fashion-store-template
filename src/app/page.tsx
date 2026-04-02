import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ShoppingBag, Heart, Search, ArrowRight, Star } from "lucide-react";

const collections = [
  { name: "Spring / Summer 2026", slug: "ss26", itemCount: 48, label: "New Collection" },
  { name: "Resort Essentials", slug: "resort", itemCount: 32, label: "Bestsellers" },
  { name: "Monochrome Edit", slug: "mono", itemCount: 24, label: "Limited" },
];

const featuredProducts = [
  {
    id: "1", name: "Silk Crepe Midi Dress", price: 340, originalPrice: 480,
    colors: ["#F5E6D0", "#1C1C1C", "#8B6F5C"],
    sizes: ["XS", "S", "M", "L"],
    badge: "Sale",
    rating: 4.8, reviews: 42,
  },
  {
    id: "2", name: "Structured Linen Blazer", price: 290, originalPrice: null,
    colors: ["#D4C4B0", "#4A3728", "#F5F5F5"],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: null,
    rating: 4.9, reviews: 67,
  },
  {
    id: "3", name: "Wide-Leg Tailored Trousers", price: 195, originalPrice: null,
    colors: ["#1C1C1C", "#8B8B8B", "#D4C4B0"],
    sizes: ["XS", "S", "M", "L"],
    badge: "New",
    rating: 4.7, reviews: 28,
  },
  {
    id: "4", name: "Cashmere Knit Vest", price: 420, originalPrice: null,
    colors: ["#F5E6D0", "#2D5A3D", "#8B6F5C"],
    sizes: ["One Size"],
    badge: null,
    rating: 4.9, reviews: 89,
  },
];

export default function StorePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top banner */}
      <div className="bg-primary text-primary-foreground text-center text-xs py-2 tracking-widest uppercase">
        Complimentary shipping on orders over $200
      </div>

      {/* Header */}
      <header className="border-b bg-background sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-16 flex items-center justify-between">
            <button className="p-2 -ml-2 hover:opacity-60 transition-opacity">
              <Search className="h-5 w-5" />
            </button>
            <Link href="/" className="font-[var(--font-cormorant)] text-2xl font-semibold tracking-[0.2em] uppercase">
              MAISON
            </Link>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:opacity-60 transition-opacity relative">
                <Heart className="h-5 w-5" />
              </button>
              <button className="p-2 -mr-2 hover:opacity-60 transition-opacity relative">
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-primary text-primary-foreground text-[9px] flex items-center justify-center font-bold">2</span>
              </button>
            </div>
          </div>
          <nav className="hidden md:flex items-center justify-center gap-8 h-10 text-xs tracking-widest uppercase">
            {["New Arrivals", "Collections", "Ready-to-Wear", "Accessories", "Sale"].map((item) => (
              <Link key={item} href="#" className="hover:opacity-60 transition-opacity">{item}</Link>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative h-[70vh] bg-muted flex items-end">
          <div
            className="absolute inset-0 bg-gradient-to-r from-stone-200 to-rose-100"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
            <div className="max-w-lg space-y-4">
              <Badge variant="outline" className="uppercase tracking-widest text-xs border-current">
                Spring / Summer 2026
              </Badge>
              <h1 className="font-[var(--font-cormorant)] text-5xl md:text-7xl font-light leading-tight">
                The Art of<br />Quiet Luxury
              </h1>
              <p className="text-sm text-muted-foreground max-w-xs">
                Refined essentials crafted for the modern wardrobe. Timeless pieces, elevated fabrics.
              </p>
              <div className="flex gap-3 pt-2">
                <Button className="uppercase tracking-widest text-xs px-8">Shop Now</Button>
                <Button variant="outline" className="uppercase tracking-widest text-xs">Lookbook</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Collections */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="font-[var(--font-cormorant)] text-3xl">Collections</h2>
            <Link href="#" className="text-xs uppercase tracking-widest flex items-center gap-1 hover:opacity-60 transition-opacity">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {collections.map((col) => (
              <Link key={col.slug} href={`/collections/${col.slug}`} className="group">
                <div className="aspect-[3/4] bg-gradient-to-br from-stone-100 to-rose-50 rounded-lg overflow-hidden relative mb-3">
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  <Badge className="absolute top-4 left-4 text-xs">{col.label}</Badge>
                </div>
                <h3 className="font-medium text-sm">{col.name}</h3>
                <p className="text-xs text-muted-foreground">{col.itemCount} pieces</p>
              </Link>
            ))}
          </div>
        </section>

        <Separator />

        {/* Featured products */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="font-[var(--font-cormorant)] text-3xl">Featured Pieces</h2>
            <Link href="#" className="text-xs uppercase tracking-widest flex items-center gap-1 hover:opacity-60 transition-opacity">
              Shop all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group">
                <div className="relative aspect-[3/4] bg-gradient-to-br from-stone-100 to-stone-200 rounded overflow-hidden mb-3">
                  {product.badge && (
                    <Badge className="absolute top-3 left-3 text-xs z-10">{product.badge}</Badge>
                  )}
                  <button className="absolute top-3 right-3 z-10 p-1.5 bg-background/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background">
                    <Heart className="h-3.5 w-3.5" />
                  </button>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-medium leading-tight">{product.name}</h3>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-sm">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-muted-foreground line-through">${product.originalPrice}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-0.5">
                    <Star className="h-3 w-3 fill-primary text-primary" />
                    <span className="text-xs text-muted-foreground">{product.rating} ({product.reviews})</span>
                  </div>
                  <div className="flex gap-1.5 pt-1">
                    {product.colors.map((color) => (
                      <div
                        key={color}
                        className="h-4 w-4 rounded-full border border-border/50 cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Editorial banner */}
        <section className="bg-gradient-to-r from-stone-800 to-stone-900 text-white py-20 text-center">
          <div className="max-w-2xl mx-auto px-6 space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-stone-400">The Maison Standard</p>
            <h2 className="font-[var(--font-cormorant)] text-4xl md:text-5xl font-light">
              Clothes that last a lifetime
            </h2>
            <p className="text-stone-400 text-sm">
              Every piece is crafted from sustainably sourced materials by artisans
              who have spent decades perfecting their craft.
            </p>
            <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 uppercase tracking-widest text-xs mt-4">
              Our Story
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t py-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <p className="font-[var(--font-cormorant)] text-xl font-semibold tracking-widest uppercase mb-4">MAISON</p>
            <p className="text-muted-foreground text-xs leading-relaxed">Modern fashion for the thoughtful consumer. Quality over quantity.</p>
          </div>
          {[
            { title: "Shop", links: ["New Arrivals", "Collections", "Sale", "Gift Cards"] },
            { title: "Help", links: ["Sizing Guide", "Shipping & Returns", "FAQs", "Contact"] },
            { title: "Company", links: ["About", "Sustainability", "Careers", "Press"] },
          ].map((col) => (
            <div key={col.title}>
              <p className="font-medium uppercase tracking-widest text-xs mb-4">{col.title}</p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{link}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t text-xs text-muted-foreground flex justify-between">
          <p>© 2026 MAISON. All rights reserved.</p>
          <p>Built with Next.js 15 · Tailwind CSS 4</p>
        </div>
      </footer>
    </div>
  );
}
