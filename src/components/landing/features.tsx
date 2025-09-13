import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Smartphone, 
  ShoppingCart, 
  Calendar, 
  BarChart3, 
  Palette, 
  Users 
} from "lucide-react";

const features = [
  {
    icon: Smartphone,
    title: "Menu Digital",
    description: "Cardápio online responsivo com fotos, descrições e preços. Seus clientes podem navegar facilmente pelo menu."
  },
  {
    icon: ShoppingCart,
    title: "Pedidos Online",
    description: "Sistema completo de pedidos com carrinho, pagamentos e notificações em tempo real."
  },
  {
    icon: Calendar,
    title: "Reservas de Mesa",
    description: "Gestão inteligente de reservas com confirmações automáticas e controle de disponibilidade."
  },
  {
    icon: BarChart3,
    title: "Relatórios Avançados",
    description: "Dashboard com métricas de vendas, pratos mais vendidos, horários de pico e análises detalhadas."
  },
  {
    icon: Palette,
    title: "White-Label",
    description: "Personalize completamente: logo, cores, tipografia e até mesmo seu próprio domínio."
  },
  {
    icon: Users,
    title: "Gestão de Equipe",
    description: "Controle de acesso, permissões e gestão da equipe com diferentes níveis de usuário."
  }
];

export function Features() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Tudo que você precisa para modernizar seu negócio
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Uma plataforma completa que cresce com o seu estabelecimento, 
            desde pequenos bares até grandes redes de pizzarias.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={feature.title} 
              className="border-border hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}