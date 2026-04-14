import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Search, 
  Filter, 
  MoreVertical, 
  UserPlus, 
  Shield, 
  Ban,
  Mail,
  MoreHorizontal
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function UserManagement() {
  const users = [
    { id: 1, name: "Andry Rakoto", email: "andry@example.com", role: "Admin", region: "Analamanga", status: "Actif" },
    { id: 2, name: "Mialy Tahina", email: "mialy@example.com", role: "Modérateur", region: "Atsinanana", status: "Actif" },
    { id: 3, name: "Faly Heriniaina", email: "faly@example.com", role: "Membre", region: "Boeny", status: "Actif" },
    { id: 4, name: "Lova Soa", email: "lova@example.com", role: "Membre", region: "Diana", status: "Banni" },
    { id: 5, name: "Sitraka Eli", email: "sitraka@example.com", role: "Membre", region: "Sava", status: "Actif" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gestion Utilisateurs</h1>
          <p className="text-muted-foreground">Gérez les rôles et les accès de la communauté.</p>
        </div>
        <Button className="rounded-full px-6">
          <UserPlus className="mr-2 h-4 w-4" /> Ajouter un utilisateur
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-4 bg-secondary/20 p-4 rounded-2xl border border-border/50">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Rechercher un utilisateur..." className="pl-10 bg-background border-border" />
        </div>
        <Button variant="outline" className="border-border">
          <Filter className="mr-2 h-4 w-4" /> Filtrer par rôle
        </Button>
      </div>

      <Card className="bg-secondary/10 border-border/50">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border/50 hover:bg-transparent">
                <TableHead className="text-muted-foreground uppercase tracking-widest text-[10px] pl-6">Utilisateur</TableHead>
                <TableHead className="text-muted-foreground uppercase tracking-widest text-[10px]">Rôle</TableHead>
                <TableHead className="text-muted-foreground uppercase tracking-widest text-[10px]">Région</TableHead>
                <TableHead className="text-muted-foreground uppercase tracking-widest text-[10px]">Statut</TableHead>
                <TableHead className="text-right text-muted-foreground uppercase tracking-widest text-[10px] pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id} className="border-border/50 hover:bg-secondary/30 transition-colors">
                  <TableCell className="pl-6">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 border border-border">
                        <AvatarImage src={`https://picsum.photos/seed/user${user.id}/100`} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-bold text-sm">{user.name}</span>
                        <span className="text-[10px] text-muted-foreground">{user.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-white/5 text-white/70 text-[10px] uppercase tracking-wider">
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{user.region}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`text-[10px] border-border/50 ${
                      user.status === 'Actif' ? 'text-green-500' : 'text-red-500'
                    }`}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-card border-border">
                        <DropdownMenuItem className="flex items-center gap-2">
                          <Shield className="h-4 w-4" /> Promouvoir
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-2">
                          <Mail className="h-4 w-4" /> Envoyer un message
                        </DropdownMenuItem>
                        <DropdownMenuItem className="flex items-center gap-2 text-destructive focus:text-destructive">
                          <Ban className="h-4 w-4" /> Bannir
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
