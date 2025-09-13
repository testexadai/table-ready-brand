import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Como funciona o teste grátis?",
    answer: "Você tem 14 dias para testar todas as funcionalidades sem limitações. Não é necessário cartão de crédito para começar e você pode cancelar a qualquer momento."
  },
  {
    question: "Posso personalizar completamente a aparência?",
    answer: "Sim! Com nosso sistema white-label você pode personalizar logo, cores, tipografia, domínio e até mesmo textos da interface para que o sistema tenha a cara do seu estabelecimento."
  },
  {
    question: "O sistema funciona no celular?",
    answer: "Perfeitamente! Tanto o dashboard administrativo quanto o menu digital para seus clientes são 100% responsivos e funcionam em qualquer dispositivo."
  },
  {
    question: "Como meus clientes fazem pedidos?",
    answer: "Seus clientes acessam seu menu digital pelo celular, escolhem os itens, fazem o pedido online e você recebe a notificação instantaneamente no seu dashboard."
  },
  {
    question: "Preciso de conhecimento técnico?",
    answer: "Não! O sistema foi feito para ser simples. Configuração em 5 minutos, interface intuitiva e suporte completo para te ajudar em qualquer dúvida."
  },
  {
    question: "Posso integrar com outros sistemas?",
    answer: "Oferecemos integrações com principais gateways de pagamento, delivery, sistemas fiscais e APIs personalizadas para empresas."
  },
  {
    question: "E se eu quiser cancelar?",
    answer: "Você pode cancelar a qualquer momento, sem multas ou taxas. Seus dados ficam disponíveis por 30 dias caso queira reativar sua conta."
  },
  {
    question: "Tem suporte em português?",
    answer: "Sim! Oferecemos suporte completo em português por chat, email e telefone, com horários estendidos para te ajudar quando precisar."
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
            Tire suas dúvidas sobre o RestaurantOS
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
              href="mailto:suporte@restaurantos.com" 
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