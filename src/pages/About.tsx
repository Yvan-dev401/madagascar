import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Target, 
  Eye, 
  Heart, 
  ShieldCheck, 
  Users, 
  Globe, 
  Zap 
} from "lucide-react";

export default function About() {
  const pillars = [
    { icon: Target, title: "Mission", desc: "Connecter les citoyens malagasy pour favoriser l'entraide et le développement local." },
    { icon: Eye, title: "Vision", desc: "Devenir le hub numérique de référence pour la solidarité et l'innovation sociale à Madagascar." },
    { icon: Heart, title: "Valeurs", desc: "Transparence, intégrité, solidarité et engagement communautaire." },
    { icon: ShieldCheck, title: "Fiabilité", desc: "Des informations vérifiées et une modération active pour une plateforme saine." },
    { icon: Users, title: "Communauté", desc: "Une plateforme faite par les Malagasy, pour les Malagasy." },
    { icon: Globe, title: "Impact", desc: "Des solutions concrètes aux problèmes du quotidien grâce à l'intelligence collective." },
    { icon: Zap, title: "Innovation", desc: "Utiliser le meilleur de la technologie pour servir le bien commun." },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-16 pb-20">
      {/* Hero */}
      <section className="text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Badge variant="outline" className="mb-4 border-white/20 text-white/80">Notre Histoire</Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Une plateforme née d'une volonté de <span className="text-white">changement</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            MadaConnect est né du constat que la solidarité malagasy, bien que forte, 
            manquait d'un outil moderne pour s'exprimer pleinement à l'ère du numérique. 
            Nous avons créé cet espace pour que chaque voix compte et que chaque opportunité 
            soit accessible à tous.
          </p>
        </motion.div>
      </section>

      {/* Pillars Grid */}
      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pillars.map((pillar, i) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="h-full bg-secondary/20 border-border/50 hover:border-white/20 transition-all group">
              <CardContent className="p-6 space-y-4">
                <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold">{pillar.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {pillar.desc}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      {/* Team Section */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">L'Équipe</h2>
          <p className="text-muted-foreground">Des passionnés engagés pour le développement de Madagascar.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="text-center space-y-3">
              <div className="aspect-square rounded-2xl overflow-hidden bg-secondary border border-border/50">
                <img 
                  src={`https://picsum.photos/seed/team${i}/300/300`} 
                  alt="Team member" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="font-bold">Membre {i}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest">Fondateur / Rôle</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
