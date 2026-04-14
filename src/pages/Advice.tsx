import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Play, 
  FileText, 
  Image as ImageIcon, 
  Search, 
  Bookmark, 
  Share2,
  ChevronRight,
  Eye,
  Clock
} from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Advice() {
  const tips = [
    { id: 1, type: "video", title: "Comment lancer son projet agricole à Madagascar", category: "Agriculture", author: "Dr. Rakoto", views: "2.4k", duration: "12:30" },
    { id: 2, title: "Guide complet : Obtenir son premier emploi à Antananarivo", category: "Carrière", author: "Mialy H.", views: "5.1k", duration: "8 min read" },
    { id: 3, title: "Les bases de la gestion financière pour les PME", category: "Business", author: "Faly R.", views: "1.8k", duration: "15:45" },
    { id: 4, title: "Infographie : Les gestes pour protéger l'environnement local", category: "Écologie", author: "Association Green", views: "3.2k", duration: "Infographie" },
  ];

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Conseils & Guides</h1>
          <p className="text-muted-foreground">Apprenez, progressez et partagez votre savoir.</p>
        </div>
        <div className="relative w-full md:w-[300px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Rechercher un conseil..." className="pl-10 bg-secondary/30 border-border" />
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-secondary/50 border border-border p-1 h-12 rounded-xl mb-8">
          <TabsTrigger value="all" className="rounded-lg px-6">Tous</TabsTrigger>
          <TabsTrigger value="video" className="rounded-lg px-6"><Play className="mr-2 h-4 w-4" /> Vidéos</TabsTrigger>
          <TabsTrigger value="article" className="rounded-lg px-6"><FileText className="mr-2 h-4 w-4" /> Articles</TabsTrigger>
          <TabsTrigger value="infographic" className="rounded-lg px-6"><ImageIcon className="mr-2 h-4 w-4" /> Infographies</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-0">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tips.map((tip, i) => (
              <motion.div
                key={tip.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="overflow-hidden bg-secondary/10 border-border/50 hover:border-white/20 transition-all group cursor-pointer">
                  <div className="aspect-video relative overflow-hidden bg-secondary">
                    <img 
                      src={`https://picsum.photos/seed/tip${i}/600/340`} 
                      alt={tip.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      {tip.type === "video" && (
                        <div className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="h-6 w-6 text-white fill-white" />
                        </div>
                      )}
                    </div>
                    <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-[10px] px-2 py-1 rounded text-white font-medium">
                      {tip.duration}
                    </div>
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-[10px] uppercase tracking-wider border-border/50">
                        {tip.category}
                      </Badge>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
                          <Bookmark className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold leading-tight group-hover:text-white transition-colors">
                      {tip.title}
                    </h3>
                    <div className="flex items-center justify-between pt-4 border-t border-border/30 text-[11px] text-muted-foreground">
                      <span className="font-medium">Par {tip.author}</span>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {tip.views}</span>
                        <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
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
