import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar as CalendarIcon, 
  MapPin, 
  Users, 
  Clock, 
  Plus,
  Search,
  ArrowRight
} from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Events() {
  const events = [
    { id: 1, title: "Forum de l'Entrepreneuriat Malagasy", date: "25 Avril 2024", time: "09:00", location: "CCI Ivato, Antananarivo", category: "Business", attendees: 450 },
    { id: 2, title: "Festival des Arts de Toamasina", date: "02 Mai 2024", time: "14:00", location: "Bord de mer, Toamasina", category: "Culture", attendees: 1200 },
    { id: 3, title: "Atelier Tech : IA et Développement Local", date: "15 Mai 2024", time: "10:00", location: "En ligne / Zoom", category: "Tech", attendees: 150 },
    { id: 4, title: "Journée de Reboisement Communautaire", date: "20 Mai 2024", time: "07:30", location: "Ankazobe", category: "Environnement", attendees: 300 },
  ];

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Événements</h1>
          <p className="text-muted-foreground">Découvrez et participez aux événements de la communauté.</p>
        </div>
        <Button className="rounded-full px-6">
          <Plus className="mr-2 h-4 w-4" /> Créer un événement
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-4 bg-secondary/20 p-4 rounded-2xl border border-border/50">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Rechercher un événement..." className="pl-10 bg-background border-border" />
        </div>
        <Button variant="outline" className="border-border">Ce mois-ci</Button>
        <Button variant="outline" className="border-border">Par catégorie</Button>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {events.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="overflow-hidden bg-secondary/10 border-border/50 hover:border-white/20 transition-all group cursor-pointer">
              <CardContent className="p-0 flex flex-col sm:flex-row h-full">
                <div className="w-full sm:w-48 h-48 sm:h-auto relative overflow-hidden shrink-0">
                  <img 
                    src={`https://picsum.photos/seed/event${i}/400/400`} 
                    alt={event.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-white text-black rounded-lg p-2 text-center min-w-[50px] shadow-xl">
                    <span className="block text-xs font-bold uppercase">{event.date.split(' ')[1]}</span>
                    <span className="block text-xl font-black">{event.date.split(' ')[0]}</span>
                  </div>
                </div>
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <Badge variant="secondary" className="bg-white/5 text-white/70 text-[10px] uppercase tracking-wider mb-3">
                      {event.category}
                    </Badge>
                    <h3 className="text-xl font-bold mb-4 group-hover:text-white transition-colors leading-tight">
                      {event.title}
                    </h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" /> {event.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" /> {event.time}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-border/30">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Users className="h-4 w-4" /> {event.attendees} inscrits
                    </div>
                    <Button variant="ghost" size="sm" className="group/btn">
                      S'inscrire <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
