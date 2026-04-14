import * as React from "react";
import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { 
  AlertTriangle, 
  Plus, 
  MapPin, 
  Filter, 
  Search,
  Users,
  Clock,
  Camera
} from "lucide-react";
import { toast } from "sonner";

const regions = [
  "Analamanga", "Atsinanana", "Boeny", "Diana", "Sava", "Vakinankaratra", "Atsimo-Andrefana", "Haute Matsiatra"
];

const categories = [
  "Infrastructure", "Eau & Assainissement", "Électricité", "Environnement", "Santé", "Éducation", "Sécurité"
];

export default function Reports() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Signalement envoyé avec succès ! Il sera modéré prochainement.");
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Signalements Citoyens</h1>
          <p className="text-muted-foreground">Participez à l'amélioration de votre communauté.</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-full px-6">
              <Plus className="mr-2 h-4 w-4" /> Nouveau signalement
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] bg-card border-border">
            <DialogHeader>
              <DialogTitle>Signaler un problème</DialogTitle>
              <DialogDescription>
                Remplissez ce formulaire pour alerter la communauté et les autorités.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Région</label>
                  <Select required>
                    <SelectTrigger className="bg-secondary/50 border-border">
                      <SelectValue placeholder="Choisir..." />
                    </SelectTrigger>
                    <SelectContent>
                      {regions.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Catégorie</label>
                  <Select required>
                    <SelectTrigger className="bg-secondary/50 border-border">
                      <SelectValue placeholder="Choisir..." />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Localisation précise</label>
                <Input placeholder="Ex: Rue 12, quartier Itaosy..." className="bg-secondary/50 border-border" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Textarea 
                  placeholder="Décrivez le problème en quelques mots..." 
                  className="bg-secondary/50 border-border min-h-[100px]" 
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Photo (optionnel)</label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-secondary/30 transition-colors">
                  <Camera className="h-8 w-8 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Cliquez pour ajouter une photo</span>
                </div>
              </div>
              <Button type="submit" className="w-full">Envoyer le signalement</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 bg-secondary/20 p-4 rounded-2xl border border-border/50">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Rechercher..." className="pl-10 bg-background border-border" />
        </div>
        <Select>
          <SelectTrigger className="w-[180px] bg-background border-border">
            <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
            <SelectValue placeholder="Région" />
          </SelectTrigger>
          <SelectContent>
            {regions.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-[180px] bg-background border-border">
            <SelectValue placeholder="Catégorie" />
          </SelectTrigger>
          <SelectContent>
            {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* List */}
      <div className="grid md:grid-cols-2 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="bg-secondary/10 border-border/50 hover:bg-secondary/20 transition-all cursor-pointer group">
              <CardContent className="p-0 flex flex-col sm:flex-row">
                <div className="w-full sm:w-40 h-40 sm:h-auto bg-secondary relative overflow-hidden shrink-0">
                  <img 
                    src={`https://picsum.photos/seed/report${i}/400/400`} 
                    alt="Report" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <Badge className="absolute top-2 left-2 bg-black/60 backdrop-blur-md border-none text-[10px]">
                    {categories[i % categories.length]}
                  </Badge>
                </div>
                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground uppercase tracking-wider">
                        <MapPin className="h-3 w-3" />
                        {regions[i % regions.length]}
                      </div>
                      <Badge variant="outline" className="text-[10px] border-border/50">En attente</Badge>
                    </div>
                    <h3 className="font-bold mb-2 line-clamp-2 group-hover:text-white transition-colors">
                      Problème d'infrastructure majeur sur la route nationale {i}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground mt-4">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" /> {10 + i * 5} concernés
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> Il y a {i}h
                      </span>
                    </div>
                    <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px]">Voir plus</Button>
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
