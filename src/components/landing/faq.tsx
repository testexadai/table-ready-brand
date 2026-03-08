import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "O CryptoBot tem custódia dos meus fundos?",
    answer: "Não. Seus fundos permanecem sempre na sua exchange. O CryptoBot utiliza chaves API apenas com permissão de trading para executar ordens em seu nome."
  },
  {
    question: "Quais exchanges são suportadas?",
    answer: "Suportamos as principais exchanges do mercado, incluindo Binance, Coinbase, Kraken, KuCoin, OKX e Bybit."
  },
  {
    question: "Preciso deixar meu computador ligado?",
    answer: "Não. Nossos bots rodam 24/7 em servidores de nuvem de alta performance e baixa latência, garantindo que você nunca perca uma oportunidade de trade."
  },
  {
    question: "Como as estratégias de IA funcionam?",
    answer: "Nossos modelos de IA analisam milhões de pontos de dados, incluindo preço, volume, indicadores técnicos e sentimento social para tomar decisões de trading otimizadas."
  },
  {
    question: "É seguro usar chaves API?",
    answer: "Sim. Suas chaves API são criptografadas com AES-256 e armazenadas de forma segura. Recomendamos sempre desabilitar a permissão de saque nas configurações da sua exchange."
  },
  {
    question: "Posso testar sem arriscar dinheiro real?",
    answer: "Sim! Oferecemos um modo de 'Paper Trading' (Simulador) onde você pode testar suas estratégias com dinheiro virtual antes de ir para o mercado real."
  },
  {
    question: "Quais são as taxas sobre o lucro?",
    answer: "Nenhuma. O CryptoBot opera em um modelo de assinatura mensal fixa. Todo o lucro gerado pelos bots é 100% seu."
  },
  {
    question: "Tenho suporte em português?",
    answer: "Sim! Nossa equipe de suporte fala português e está disponível 24/7 para ajudar com configurações, estratégias e dúvidas técnicas."
  }
];

export function FAQ() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Perguntas Frequentes
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Tire suas dúvidas sobre o CryptoBot
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card border border-border rounded-lg px-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="font-medium">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Não encontrou sua resposta?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="text-primary hover:underline font-medium"
            >
              Fale conosco pelo chat
            </a>
            <a 
              href="mailto:suporte@cryptobot.com"
              className="text-primary hover:underline font-medium"
            >
              Envie um email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}