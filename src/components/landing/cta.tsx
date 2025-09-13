import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-hero rounded-3xl p-12 lg:p-16 text-center text-primary-foreground">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-5xl font-bold">
                Pronto para modernizar seu negócio?
              </h2>
              <p className="text-xl text-primary-foreground/90">
                Junte-se a centenas de estabelecimentos que já aumentaram suas vendas com o RestaurantOS
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-background text-foreground hover:bg-background/90 border-0 shadow-lg text-lg px-8 py-6"
              >
                Teste Grátis por 14 Dias
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="ghost" 
                className="text-primary-foreground hover:bg-white/10 border border-white/20 text-lg px-8 py-6"
              >
                Agendar Demonstração
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-8 text-sm text-primary-foreground/90">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4" />
                <span>14 dias grátis</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4" />
                <span>Sem cartão de crédito</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4" />
                <span>Setup em 5 minutos</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4" />
                <span>Suporte completo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}