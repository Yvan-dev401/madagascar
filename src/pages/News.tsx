import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Clock, 
  User, 
  CheckCircle2, 
  TrendingUp,
  ChevronRight
} from "lucide-react";

export default function News() {
  const articles = [
    { id: 1, title: "Le reboisement massif à Madagascar : un enjeu crucial pour 2024", category: "Environnement", author: "Andry R.", date: "12 Avril 2024", readTime: "5 min" },
    { id: 2, title: "Innovation : une startup malagasy primée au salon tech de Paris", category: "Technologie", author: "Mialy T.", date: "10 Avril 2024", readTime: "4 min" },
    { id: 3, title: "Culture : le retour des festivals traditionnels dans le sud", category: "Culture", author: "Faly H.", date: "08 Avril 2024", readTime: "6 min" },
    { id: 4, title: "Économie : les nouvelles mesures pour soutenir les PME locales", category: "Économie", author: "Lova S.", date: "05 Avril 2024", readTime: "7 min" },
  ];

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Actualités</h1>
          <p className="text-muted-foreground">Restez informé des dernières initiatives et nouvelles vérifiées.</p>
        </div>
        <div className="relative w-full md:w-[300px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Rechercher un article..." className="pl-10 bg-secondary/30 border-border" />
        </div>
      </div>

      {/* Featured Article */}
      <section className="group cursor-pointer">
        <div className="grid lg:grid-cols-2 gap-8 items-center bg-secondary/10 rounded-3xl border border-border/50 overflow-hidden">
          <div className="aspect-video lg:aspect-square overflow-hidden">
            <img 
              src="https://picsum.photos/seed/newsfeatured/800/800" 
              alt="Featured News" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="p-8 md:p-12 space-y-6">
            <div className="flex items-center gap-3">
              <Badge className="bg-white text-black">À la une</Badge>
              <Badge variant="outline" className="border-border/50 text-muted-foreground">Société</Badge>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight group-hover:text-white transition-colors">
              Comment la solidarité numérique transforme les villages isolés de Madagascar
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Une enquête exclusive sur l'impact des nouvelles technologies dans l'accès aux soins 
              et à l'éducation dans les zones les plus reculées de la Grande Île.
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><User className="h-4 w-4" /> Par Sarah M.</span>
              <span className="flex items-center gap-2"><Clock className="h-4 w-4" /> 8 min de lecture</span>
              <span className="flex items-center gap-1 text-white font-medium"><CheckCircle2 className="h-4 w-4" /> Info vérifiée</span>
            </div>
            <Button variant="outline" className="rounded-full group-hover:bg-white group-hover:text-black transition-all">
              Lire l'article complet <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
          {articles.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-4 bg-secondary">
                <img 
                  src={`https://picsum.photos/seed/news${i}/600/400`} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-white/5 text-white/70 text-[10px] uppercase tracking-wider">
                    {article.category}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{article.date}</span>
                </div>
                <h3 className="text-xl font-bold leading-snug group-hover:text-white transition-colors">
                  {article.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><User className="h-3 w-3" /> {article.author}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {article.readTime}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sidebar: Trending & Categories */}
        <aside className="space-y-8">
          <section className="bg-secondary/20 rounded-3xl p-6 border border-border/50">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="h-5 w-5 text-white" />
              <h3 className="font-bold">Tendances</h3>
            </div>
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4 group cursor-pointer">
                  <span className="text-2xl font-black text-white/10 group-hover:text-white/30 transition-colors">0{i}</span>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold leading-tight group-hover:text-white transition-colors">
                      Les 5 destinations écotouristiques à découvrir absolument cette année
                    </h4>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">1.2k lectures</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="font-bold px-2">Catégories</h3>
            <div className="flex flex-wrap gap-2">
              {["Société", "Économie", "Culture", "Tech", "Environnement", "Santé", "Éducation"].map((cat) => (
                <Badge key={cat} variant="outline" className="px-4 py-1.5 rounded-full border-border/50 hover:bg-secondary cursor-pointer transition-colors">
                  {cat}
                </Badge>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
