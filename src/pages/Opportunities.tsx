import { useState } from "react";
import { motion } from "motion/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Briefcase, 
  GraduationCap, 
  MapPin, 
  Clock, 
  Building2, 
  Search, 
  Filter,
  ArrowUpRight,
  Plus
} from "lucide-react";

export default function Opportunities() {
  const [activeTab, setActiveTab] = useState("jobs");

  const jobs = [
    { id: 1, title: "Développeur Fullstack React/Node", company: "MadaTech Solutions", location: "Antananarivo", type: "CDI", deadline: "30 Avril 2024" },
    { id: 2, title: "Responsable Marketing Digital", company: "EcoMada", location: "Toamasina", type: "CDD", deadline: "15 Mai 2024" },
    { id: 3, title: "Ingénieur Agronome", company: "AgriPlus Madagascar", location: "Antsirabe", type: "CDI", deadline: "10 Mai 2024" },
  ];

  const scholarships = [
    { id: 1, title: "Bourse d'Excellence Master", org: "Fondation Solidarité", location: "International", type: "Bourse", deadline: "31 Mai 2024" },
    { id: 2, title: "Aide à la formation technique", org: "Ministère de l'Emploi", location: "National", type: "Aide", deadline: "20 Juin 2024" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Opportunités</h1>
          <p className="text-muted-foreground">Trouvez votre prochain défi professionnel ou académique.</p>
        </div>
        <Button className="rounded-full px-6">
          <Plus className="mr-2 h-4 w-4" /> Déposer une offre
        </Button>
      </div>

      {/* Featured Opportunity */}
      <section className="relative overflow-hidden rounded-3xl bg-secondary/30 border border-border p-6 md:p-10">
        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <Badge className="bg-white text-black hover:bg-white/90">À la une</Badge>
            <h2 className="text-3xl font-bold leading-tight">Programme de bourses pour l'innovation numérique 2024</h2>
            <p className="text-muted-foreground">
              Une opportunité unique pour les jeunes talents malagasy de se former aux technologies de pointe. 
              Prise en charge complète des frais de scolarité et mentorat personnalisé.
            </p>
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1"><Building2 className="h-4 w-4" /> Fondation MadaTech</span>
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> Deadline: 15 Juin</span>
            </div>
            <Button size="lg" className="rounded-full">Postuler maintenant</Button>
          </div>
          <div className="hidden md:block aspect-video rounded-2xl overflow-hidden border border-border/50">
            <img 
              src="https://picsum.photos/seed/scholarship/800/450" 
              alt="Featured" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      <Tabs defaultValue="jobs" className="w-full" onValueChange={setActiveTab}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <TabsList className="bg-secondary/50 border border-border p-1 h-12 rounded-xl">
            <TabsTrigger value="jobs" className="rounded-lg px-6 data-[state=active]:bg-background data-[state=active]:text-white">
              <Briefcase className="mr-2 h-4 w-4" /> Emplois
            </TabsTrigger>
            <TabsTrigger value="scholarships" className="rounded-lg px-6 data-[state=active]:bg-background data-[state=active]:text-white">
              <GraduationCap className="mr-2 h-4 w-4" /> Bourses & Aides
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Rechercher..." className="pl-10 bg-secondary/30 border-border w-[200px] md:w-[300px]" />
            </div>
            <Button variant="outline" size="icon" className="border-border">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <TabsContent value="jobs" className="mt-0">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full bg-secondary/10 border-border/50 hover:border-white/20 transition-all group cursor-pointer">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4">
                      <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center">
                        <Building2 className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <Badge variant="secondary" className="bg-white/5 text-white/70">{job.type}</Badge>
                    </div>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-white transition-colors">{job.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{job.company}</p>
                    
                    <div className="mt-auto space-y-3">
                      <div className="flex items-center gap-4 text-[11px] text-muted-foreground uppercase tracking-wider">
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {job.deadline}</span>
                      </div>
                      <Button variant="ghost" className="w-full justify-between group/btn text-xs h-9">
                        Détails de l'offre <ArrowUpRight className="h-3 w-3 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="scholarships" className="mt-0">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scholarships.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full bg-secondary/10 border-border/50 hover:border-white/20 transition-all group cursor-pointer">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4">
                      <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center">
                        <GraduationCap className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <Badge variant="secondary" className="bg-white/5 text-white/70">{s.type}</Badge>
                    </div>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-white transition-colors">{s.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{s.org}</p>
                    
                    <div className="mt-auto space-y-3">
                      <div className="flex items-center gap-4 text-[11px] text-muted-foreground uppercase tracking-wider">
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {s.location}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {s.deadline}</span>
                      </div>
                      <Button variant="ghost" className="w-full justify-between group/btn text-xs h-9">
                        Détails de l'aide <ArrowUpRight className="h-3 w-3 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
