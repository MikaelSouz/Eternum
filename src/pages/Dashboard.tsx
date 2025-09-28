import { 
  BookOpen, 
  TrendingUp, 
  Calendar, 
  Users,
  FileText,
  Heart,
  Star,
  Plus
} from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const statsData = [
  {
    title: "Total de Esboços",
    value: "127",
    description: "Esboços salvos",
    icon: BookOpen,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Este Mês",
    value: "12",
    description: "Novos esboços",
    icon: TrendingUp,
    color: "text-growth",
    bgColor: "bg-growth/10",
  },
  {
    title: "Próximas Pregações",
    value: "3",
    description: "Esta semana",
    icon: Calendar,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
  {
    title: "Favoritos",
    value: "24",
    description: "Esboços marcados",
    icon: Heart,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
  },
];

const topThemes = [
  { theme: "Amor de Deus", count: 15, trending: true },
  { theme: "Esperança", count: 12, trending: false },
  { theme: "Fé e Confiança", count: 10, trending: true },
  { theme: "Perdão", count: 8, trending: false },
  { theme: "Salvação", count: 7, trending: true },
];

const frequentTexts = [
  { reference: "João 3:16", count: 8, book: "João" },
  { reference: "Salmos 23:1", count: 6, book: "Salmos" },
  { reference: "Romanos 8:28", count: 5, book: "Romanos" },
  { reference: "Filipenses 4:13", count: 4, book: "Filipenses" },
  { reference: "Mateus 28:19", count: 4, book: "Mateus" },
];

const recentActivity = [
  { title: "O Amor Transformador", type: "Criado", time: "2 horas atrás" },
  { title: "Esperança nas Tribulações", type: "Editado", time: "1 dia atrás" },
  { title: "A Graça Salvadora", type: "Favorito", time: "2 dias atrás" },
  { title: "Caminhando pela Fé", type: "Criado", time: "3 dias atrás" },
];

export default function Dashboard() {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in-up">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-crimson font-semibold text-foreground">
              Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Bem-vindo de volta, Pastor Antonio! Aqui está um resumo da sua atividade.
            </p>
          </div>
          
          <Button className="w-fit" size="lg">
            <Plus className="h-4 w-4 mr-2" />
            Novo Esboço
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat) => (
            <Card key={stat.title} className="shadow-soft hover:shadow-medium transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Themes */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-growth" />
                Temas Mais Utilizados
              </CardTitle>
              <CardDescription>
                Os temas que você mais aborda em seus esboços
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topThemes.map((theme, index) => (
                  <div key={theme.theme} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                        {index + 1}
                      </div>
                      <span className="font-medium">{theme.theme}</span>
                      {theme.trending && (
                        <Badge variant="secondary" className="text-xs">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          Tendência
                        </Badge>
                      )}
                    </div>
                    <span className="text-sm text-muted-foreground font-medium">
                      {theme.count} vezes
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Frequent Bible Texts */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Textos Bíblicos Frequentes
              </CardTitle>
              <CardDescription>
                Os versículos que você mais utiliza como base
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {frequentTexts.map((text, index) => (
                  <div key={text.reference} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-spiritual text-spiritual-foreground text-xs font-medium">
                        {index + 1}
                      </div>
                      <div>
                        <span className="font-medium">{text.reference}</span>
                        <div className="text-xs text-muted-foreground">{text.book}</div>
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground font-medium">
                      {text.count} vezes
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Atividade Recente
            </CardTitle>
            <CardDescription>
              Suas últimas ações no sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-muted/30">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{activity.title}</span>
                      <Badge variant="outline" className="text-xs">
                        {activity.type}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {activity.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}