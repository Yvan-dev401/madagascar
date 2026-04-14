import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  AlertTriangle, 
  Newspaper, 
  Calendar, 
  Briefcase,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
  CheckCircle2,
  XCircle,
  Clock
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";

export default function AdminDashboard() {
  const stats = [
    { label: "Utilisateurs actifs", value: "12,450", change: "+12%", trend: "up", icon: Users },
    { label: "Signalements en attente", value: "48", change: "-5%", trend: "down", icon: AlertTriangle },
    { label: "Articles publiés", value: "156", change: "+8%", trend: "up", icon: Newspaper },
    { label: "Offres actives", value: "32", change: "+2%", trend: "up", icon: Briefcase },
  ];

  const recentReports = [
    { id: "REP-001", title: "Coupure d'eau Itaosy", region: "Analamanga", status: "En attente", date: "Il y a 2h" },
    { id: "REP-002", title: "Route dégradée RN7", region: "Vakinankaratra", status: "Validé", date: "Il y a 5h" },
    { id: "REP-003", title: "Délestage Mahajanga", region: "Boeny", status: "Transmis", date: "Il y a 8h" },
    { id: "REP-004", title: "Pollution rivière", region: "Atsinanana", status: "En attente", date: "Il y a 1j" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Admin</h1>
        <p className="text-muted-foreground">Vue d'ensemble de l'activité de la plateforme.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="bg-secondary/20 border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center">
                    <stat.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-medium ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.change}
                    {stat.trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Reports Table */}
        <Card className="lg:col-span-2 bg-secondary/10 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-bold">Signalements récents</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs">Voir tout</Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border/50 hover:bg-transparent">
                  <TableHead className="text-muted-foreground uppercase tracking-widest text-[10px]">ID</TableHead>
                  <TableHead className="text-muted-foreground uppercase tracking-widest text-[10px]">Titre</TableHead>
                  <TableHead className="text-muted-foreground uppercase tracking-widest text-[10px]">Région</TableHead>
                  <TableHead className="text-muted-foreground uppercase tracking-widest text-[10px]">Statut</TableHead>
                  <TableHead className="text-right text-muted-foreground uppercase tracking-widest text-[10px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentReports.map((report) => (
                  <TableRow key={report.id} className="border-border/50 hover:bg-secondary/30 transition-colors">
                    <TableCell className="font-mono text-[10px]">{report.id}</TableCell>
                    <TableCell className="font-medium text-sm">{report.title}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{report.region}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[10px] border-border/50 ${
                        report.status === 'En attente' ? 'text-yellow-500' : 
                        report.status === 'Validé' ? 'text-green-500' : 'text-blue-500'
                      }`}>
                        {report.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-green-500 hover:bg-green-500/10">
                          <CheckCircle2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:bg-red-500/10">
                          <XCircle className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Activity Feed */}
        <Card className="bg-secondary/10 border-border/50">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Activité récente</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex gap-4">
                <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm">
                    <span className="font-bold">Admin {i}</span> a validé un signalement à <span className="font-bold">Diana</span>
                  </p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Il y a {i * 10} min</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
