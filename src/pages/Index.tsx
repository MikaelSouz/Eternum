import { Link } from "react-router-dom";
import { BookOpen, Users, Shield, TrendingUp, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: BookOpen,
    title: "Biblioteca Organizada",
    description: "Organize seus esboços por tema, texto bíblico e tags para encontrar rapidamente o que precisa."
  },
  {
    icon: Users,
    title: "Interface Amigável",
    description: "Design intuitivo pensado especificamente para pastores e pregadores, sem distrações."
  },
  {
    icon: Shield,
    title: "Armazenamento Seguro",
    description: "Seus esboços ficam seguros na nuvem, acessíveis de qualquer lugar e a qualquer momento."
  },
  {
    icon: TrendingUp,
    title: "Relatórios Úteis",
    description: "Veja estatísticas dos seus esboços, temas mais usados e textos bíblicos favoritos."
  }
];

const benefits = [
  "Upload de arquivos DOCX e PDF",
  "Editor de texto avançado integrado",
  "Sistema de busca inteligente",
  "Agenda integrada para pregações",
  "Backup automático na nuvem",
  "Acesso de qualquer dispositivo"
];

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-primary">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <div className="w-6 h-6 bg-gradient-secondary rounded-lg"></div>
            </div>
            <div>
              <h1 className="text-2xl font-crimson font-semibold text-white">
                ETERNUM
              </h1>
              <p className="text-xs text-white/80">Sistema para Pastores</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" className="text-white hover:bg-white/10">
                Entrar
              </Button>
            </Link>
            <Link to="/cadastro">
              <Button variant="secondary">
                Criar Conta
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-crimson font-bold text-white mb-6 leading-tight">
            Organize seus esboços
            <span className="block text-gradient-secondary bg-gradient-secondary bg-clip-text text-transparent">
              de forma inteligente
            </span>
          </h2>
          
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            ETERNUM é o sistema completo para pastores e pregadores organizarem, 
            acessarem e criarem esboços de mensagens de forma prática e eficiente.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/cadastro">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                Começar Gratuitamente
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="ghost" className="text-lg px-8 py-4 text-white hover:bg-white/10">
                Já tenho conta
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-crimson font-bold text-white mb-4">
              Tudo que você precisa
            </h3>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Funcionalidades pensadas especificamente para facilitar o trabalho pastoral
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-white/10 backdrop-blur-sm border-white/20 shadow-medium">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-12 h-12 bg-gradient-secondary rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-white/70 text-center">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-4xl font-crimson font-bold text-white mb-4">
                Por que escolher o ETERNUM?
              </h3>
              <p className="text-xl text-white/80">
                Mais do que um simples organizador, é o seu assistente pastoral completo
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-success flex-shrink-0" />
                    <span className="text-white/90 text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 shadow-medium">
                <h4 className="text-2xl font-crimson font-semibold text-white mb-4">
                  Comece hoje mesmo
                </h4>
                <p className="text-white/80 mb-6">
                  Crie sua conta gratuita e comece a organizar seus esboços de forma mais eficiente.
                </p>
                <Link to="/cadastro">
                  <Button size="lg" variant="secondary" className="w-full">
                    Criar Conta Grátis
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="text-center text-white/60">
            <p>© 2024 ETERNUM. Todos os direitos reservados.</p>
            <p className="mt-2 text-sm">
              Desenvolvido com ❤️ para pastores e pregadores
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
