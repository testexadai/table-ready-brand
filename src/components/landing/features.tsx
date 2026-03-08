import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Cpu,
  Globe,
  Zap,
  BarChart3, 
  ShieldCheck,
  TrendingUp
} from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "Estratégias com IA",
    description: "Algoritmos de aprendizado de máquina que se adaptam às condições mutáveis do mercado de criptomoedas."
  },
  {
    icon: Globe,
    title: "Multi-Exchange",
    description: "Conecte-se às principais exchanges do mundo como Binance, Coinbase e Kraken em um único lugar."
  },
  {
    icon: Zap,
    title: "Execução Instantânea",
    description: "Latência ultra-baixa para garantir que suas ordens sejam executadas no melhor preço possível."
  },
  {
    icon: BarChart3,
    title: "Analytics Avançado",
    description: "Dashboard em tempo real com métricas detalhadas de performance, ROI e histórico de trades."
  },
  {
    icon: ShieldCheck,
    title: "Segurança de Elite",
    description: "Criptografia de ponta a ponta e chaves API seguras. Seus fundos permanecem sempre na sua exchange."
  },
  {
    icon: TrendingUp,
    title: "Gestão de Risco",
    description: "Ferramentas integradas de Stop Loss, Take Profit e Trailing Stop para proteger seu capital."
  }
];

export function Features() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Potencialize seus investimentos com automação
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Uma plataforma robusta projetada para traders de todos os níveis,
            desde iniciantes até investidores institucionais.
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