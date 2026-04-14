import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin, 
  Calendar, 
  Award, 
  Settings, 
  Edit3, 
  AlertTriangle, 
  MessageSquare,
  Heart,
  Share2
} from "lucide-react";

export default function Profile() {
  const user = {
    name: "Jean Dupont",
    handle: "@jeandupont",
    region: "Analamanga",
    joined: "Janvier 2024",
    bio: "Passionné par le développement communautaire et les nouvelles technologies. Toujours prêt à aider !",
    contributions: 24,
    badges: ["Pionnier", "Aideur Actif", "Vérificateur"],
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      {/* Profile Header */}
      <section className="relative overflow-hidden rounded-3xl bg-secondary/20 border border-border">
        <div className="h-32 bg-gradient-to-r from-gray-800 to-black" />
        <div className="px-8 pb-8">
          <div className="relative flex flex-col md:flex-row md:items-end gap-6 -mt-12">
            <Avatar className="h-32 w-32 border-4 border-background rounded-3xl shadow-2xl">
              <AvatarImage src="https://picsum.photos/seed/user/300" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">{user.name}</h1>
                  <p className="text-muted-foreground">{user.handle}</p>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" className="rounded-full border-border hover:bg-secondary">
                    <Share2 className="mr-2 h-4 w-4" /> Partager
                  </Button>
                  <Button className="rounded-full px-6">
                    <Edit3 className="mr-2 h-4 w-4" /> Modifier le profil
                  </Button>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground pt-2">
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {user.region}</span>
                <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> Membre depuis {user.joined}</span>
              </div>
            </div>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-4">
              <h3 className="font-bold text-lg">À propos</h3>
              <p className="text-muted-foreground leading-relaxed">
                {user.bio}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {user.badges.map(badge => (
                  <Badge key={badge} variant="secondary" className="bg-white/5 text-white/70 px-3 py-1">
                    <Award className="mr-1.5 h-3 w-3" /> {badge}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="bg-secondary/30 rounded-2xl p-6 border border-border/50 space-y-6">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="space-y-1">
                  <p className="text-2xl font-bold">{user.contributions}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Contributions</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold">156</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Points</p>
                </div>
              </div>
              <Button variant="outline" className="w-full border-border hover:bg-secondary text-xs h-9">
                Voir l'historique complet
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Content */}
      <Tabs defaultValue="contributions" className="w-full">
        <TabsList className="bg-transparent border-b border-border w-full justify-start rounded-none h-auto p-0 gap-8">
          <TabsTrigger value="contributions" className="rounded-none border-b-2 border-transparent data-[state=active]:border-white data-[state=active]:bg-transparent px-0 py-4 text-sm font-bold">
            Contributions
          </TabsTrigger>
          <TabsTrigger value="saved" className="rounded-none border-b-2 border-transparent data-[state=active]:border-white data-[state=active]:bg-transparent px-0 py-4 text-sm font-bold">
            Sauvegardés
          </TabsTrigger>
          <TabsTrigger value="settings" className="rounded-none border-b-2 border-transparent data-[state=active]:border-white data-[state=active]:bg-transparent px-0 py-4 text-sm font-bold">
            Paramètres
          </TabsTrigger>
        </TabsList>

        <TabsContent value="contributions" className="mt-8">
          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="bg-secondary/10 border-border/50 hover:bg-secondary/20 transition-all cursor-pointer group">
                <CardContent className="p-5 flex gap-4">
                  <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                    {i % 2 === 0 ? <AlertTriangle className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px] border-border/50">
                        {i % 2 === 0 ? "Signalement" : "Conseil"}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Il y a {i}j</span>
                    </div>
                    <h4 className="font-bold group-hover:text-white transition-colors">
                      {i % 2 === 0 ? "Signalement de coupure d'eau à Itaosy" : "Comment optimiser sa recherche d'emploi"}
                    </h4>
                    <div className="flex items-center gap-3 text-[10px] text-muted-foreground pt-2">
                      <span className="flex items-center gap-1"><Heart className="h-3 w-3" /> 12 likes</span>
                      <span className="flex items-center gap-1"><MessageSquare className="h-3 w-3" /> 5 commentaires</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="settings" className="mt-8">
          <Card className="bg-secondary/10 border-border/50">
            <CardContent className="p-8 space-y-8">
              <div className="space-y-4">
                <h3 className="font-bold">Notifications</h3>
                <div className="space-y-4">
                  {[
                    "Recevoir des alertes pour les nouveaux signalements dans ma région",
                    "M'informer des nouvelles opportunités d'emploi",
                    "Recevoir la newsletter hebdomadaire"
                  ].map((text, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 border border-border/50">
                      <span className="text-sm">{text}</span>
                      <div className="h-5 w-10 rounded-full bg-white/10 relative cursor-pointer">
                        <div className="absolute top-1 left-1 h-3 w-3 rounded-full bg-white" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-8 border-t border-border/30">
                <Button variant="destructive" className="rounded-full">Supprimer mon compte</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
