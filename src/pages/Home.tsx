import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  AlertTriangle, 
  Briefcase, 
  Newspaper, 
  Calendar, 
  Lightbulb, 
  Gamepad2,
  TrendingUp,
  MapPin,
  Clock,
  Users
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const categories = [
    { icon: Briefcase, label: "Emploi", path: "/opportunities", color: "from-gray-800 to-gray-900" },
    { icon: Lightbulb, label: "Conseils", path: "/advice", color: "from-gray-800 to-gray-900" },
    { icon: Newspaper, label: "Actualités", path: "/news", color: "from-gray-800 to-gray-900" },
    { icon: Calendar, label: "Événements", path: "/events", color: "from-gray-800 to-gray-900" },
    { icon: Gamepad2, label: "Jeux", path: "/games", color: "from-gray-800 to-gray-900" },
  ];

  const reports = [
    { id: 1, type: "Infrastructure", region: "Analamanga", title: "Coupure d'eau prolongée - Itaosy", status: "En cours", count: 124 },
    { id: 2, type: "Environnement", region: "Atsinanana", title: "Reboisement communautaire - Toamasina", status: "Validé", count: 45 },
    { id: 3, type: "Électricité", region: "Boeny", title: "Délestage non programmé - Mahajanga", status: "Transmis", count: 89 },
  ];

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary to-background border border-border p-8 md:p-16">
        <div className="relative z-10 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="mb-4 border-white/20 text-white/80 px-3 py-1">
              Communauté Malagasy
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-[1.1]">
              Construisons ensemble un Madagascar <span className="text-white">plus solidaire</span> et connecté
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              La plateforme d'entraide, de développement et de solidarité pour tous les Malagasy. 
              Signalez, partagez et trouvez des opportunités.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="rounded-full px-8" asChild>
                <Link to="/reports">Voir les signalements</Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 border-border hover:bg-secondary" asChild>
                <Link to="/profile">Rejoindre la communauté</Link>
              </Button>
            </div>
          </motion.div>
        </div>
        
        {/* Abstract background elements */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-white/5 blur-[80px] rounded-full" />
      </section>

      {/* Categories Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight">Services principaux</h2>
          <Button variant="ghost" className="text-muted-foreground hover:text-white group">
            Tout voir <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={cat.path}>
                <Card className="group hover:border-white/20 transition-all duration-300 bg-secondary/30 border-border/50 overflow-hidden">
                  <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <cat.icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="font-medium text-sm">{cat.label}</span>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Real-time Feed & News */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Signalements Feed */}
        <section className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-white" />
              <h2 className="text-2xl font-bold tracking-tight">Signalements récents</h2>
            </div>
            <Badge variant="secondary" className="bg-secondary text-white/80">Temps réel</Badge>
          </div>
          
          <div className="space-y-4">
            {reports.map((report) => (
              <Card key={report.id} className="bg-secondary/20 border-border/50 hover:bg-secondary/40 transition-colors cursor-pointer group">
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex gap-2">
                      <Badge variant="outline" className="text-[10px] uppercase tracking-wider border-border/50">
                        {report.type}
                      </Badge>
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground uppercase tracking-wider">
                        <MapPin className="h-3 w-3" />
                        {report.region}
                      </div>
                    </div>
                    <Badge className="bg-white/10 text-white text-[10px] hover:bg-white/20">
                      {report.status}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-white transition-colors">{report.title}</h3>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" /> {report.count} concernés
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" /> Il y a 2h
                      </span>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 text-xs">Détails</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <Button variant="outline" className="w-full border-border hover:bg-secondary" asChild>
            <Link to="/reports">Voir tous les signalements</Link>
          </Button>
        </section>

        {/* Sidebar: News & Partners */}
        <aside className="space-y-8">
          <section className="space-y-4">
            <h2 className="text-xl font-bold tracking-tight">Actualités</h2>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="aspect-video rounded-xl overflow-hidden mb-3 bg-secondary">
                    <img 
                      src={`https://picsum.photos/seed/news${i}/400/225`} 
                      alt="News" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <Badge variant="outline" className="mb-2 text-[10px] border-border/50">Société</Badge>
                  <h4 className="font-semibold leading-snug group-hover:text-white transition-colors">
                    Nouvelle initiative pour l'éducation numérique en milieu rural
                  </h4>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-secondary/30 rounded-2xl p-6 border border-border/50">
            <h2 className="text-lg font-bold mb-4">Nos Partenaires</h2>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-12 bg-background/50 rounded-lg border border-border/30 flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer">
                  <span className="text-[10px] font-bold text-muted-foreground">LOGO {i}</span>
                </div>
              ))}
            </div>
            <Button variant="link" className="w-full mt-4 text-xs text-muted-foreground hover:text-white" asChild>
              <Link to="/partners">Devenir partenaire</Link>
            </Button>
          </section>
        </aside>
      </div>
    </div>
  );
}
