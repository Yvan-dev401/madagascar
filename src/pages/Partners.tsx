import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Handshake, 
  ExternalLink, 
  Globe, 
  Mail, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Star
} from "lucide-react";

export default function Partners() {
  const partners = [
    { name: "MadaTech Solutions", sector: "Technologie", offer: "Solutions numériques pour PME", logo: "MT" },
    { name: "AgriPlus Madagascar", sector: "Agriculture", offer: "Soutien aux agriculteurs locaux", logo: "AP" },
    { name: "Fondation Solidarité", sector: "Social", offer: "Bourses et aides communautaires", logo: "FS" },
    { name: "EcoMada", sector: "Environnement", offer: "Initiatives de reboisement", logo: "EM" },
    { name: "Santé Pour Tous", sector: "Santé", offer: "Accès aux soins en milieu rural", logo: "ST" },
    { name: "EduMada", sector: "Éducation", offer: "Formations professionnelles gratuites", logo: "ED" },
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-secondary/20 border border-border p-8 md:p-16 text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 border border-white/10 mb-6">
            <Handshake className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Devenez <span className="text-white">Partenaire</span> de MadaConnect
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Rejoignez un réseau d'organisations engagées pour le développement de Madagascar. 
            Ensemble, amplifions notre impact social et économique.
          </p>
          <div className="pt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" className="rounded-full px-8">Nous contacter</Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 border-border hover:bg-secondary">Voir les avantages</Button>
          </div>
        </motion.div>
      </section>

      {/* Partners Grid */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Nos Partenaires Actuels</h2>
          <Badge variant="secondary" className="bg-white/5 text-white/80">{partners.length} Organisations</Badge>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full bg-secondary/10 border-border/50 hover:border-white/20 transition-all group">
                <CardContent className="p-6 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="h-14 w-14 rounded-xl bg-secondary flex items-center justify-center font-bold text-xl text-white group-hover:scale-110 transition-transform">
                      {partner.logo}
                    </div>
                    <Badge variant="outline" className="text-[10px] border-border/50 uppercase tracking-widest">
                      {partner.sector}
                    </Badge>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">{partner.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {partner.offer}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-border/30 flex items-center justify-between">
                    <div className="flex gap-3">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
                        <Globe className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
                        <Mail className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button variant="ghost" size="sm" className="text-xs group/btn">
                      Fiche complète <ArrowRight className="ml-2 h-3 w-3 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Partner? */}
      <section className="grid md:grid-cols-3 gap-8">
        {[
          { icon: Star, title: "Visibilité", desc: "Mettez en avant vos initiatives auprès d'une communauté active et engagée." },
          { icon: Zap, title: "Impact Direct", desc: "Contribuez directement à la résolution de problèmes locaux signalés par les citoyens." },
          { icon: ShieldCheck, title: "Crédibilité", desc: "Rejoignez une plateforme de confiance avec des informations vérifiées." },
        ].map((item, i) => (
          <div key={i} className="space-y-4 p-6 rounded-2xl bg-secondary/5 border border-border/30">
            <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center text-white">
              <item.icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold">{item.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
