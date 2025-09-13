import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "R$ 97",
    period: "/mês",
    description: "Perfeito para pequenos bares e lanchonetes",
    features: [
      "Menu digital ilimitado",
      "Até 100 pedidos/mês",
      "Reservas básicas",
      "Relatórios essenciais",
      "Suporte por email"
    ],
    cta: "Começar Teste Grátis",
    popular: false
  },
  {
    name: "Professional",
    price: "R$ 197",
    period: "/mês",
    description: "Ideal para restaurantes e pizzarias",
    features: [
      "Tudo do Starter",
      "Pedidos ilimitados",
      "Sistema de reservas avançado",
      "Relatórios completos",
      "White-label completo",
      "Domínio personalizado",
      "Suporte prioritário"
    ],
    cta: "Começar Teste Grátis",
    popular: true
  },
  {
    name: "Enterprise",
    price: "R$ 397",
    period: "/mês",
    description: "Para redes e grandes estabelecimentos",
    features: [
      "Tudo do Professional",
      "Multi-localização",
      "API personalizada",
      "Integrações avançadas",
      "Gestão de franquias",
      "Suporte 24/7",
      "Gerente de conta dedicado"
    ],
    cta: "Falar com Vendas",
    popular: false
  }
];

export function Pricing() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Planos que crescem com seu negócio
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comece gratuitamente e escale conforme sua necessidade. 
            Todos os planos incluem 14 dias de teste grátis.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={plan.name}
              className={`relative border-border hover:shadow-lg transition-all duration-300 animate-fade-in ${
                plan.popular ? "ring-2 ring-primary" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {plan.popular && (
                <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                  Mais Popular
                </Badge>
              )}
              
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <div className="space-y-2">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <p className="text-muted-foreground">{plan.description}</p>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center space-x-3">
                      <Check className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className="w-full" 
                  variant={plan.popular ? "default" : "outline"}
                  size="lg"
                >
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Precisa de algo específico?{" "}
            <a href="/contact" className="text-primary hover:underline font-medium">
              Fale conosco para um plano personalizado
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}