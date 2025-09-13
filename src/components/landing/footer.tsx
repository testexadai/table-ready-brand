import { NavLink } from "@/components/ui/nav-link";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">R</span>
              </div>
              <span className="font-bold text-xl">RestaurantOS</span>
            </div>
            <p className="text-muted-foreground">
              A plataforma completa para modernizar bares e pizzarias com tecnologia de ponta.
            </p>
          </div>

          {/* Product */}
          <div className="space-y-4">
            <h3 className="font-semibold">Produto</h3>
            <nav className="flex flex-col space-y-2">
              <NavLink href="/features">Funcionalidades</NavLink>
              <NavLink href="/pricing">Preços</NavLink>
              <NavLink href="/demo">Demonstração</NavLink>
              <NavLink href="/updates">Atualizações</NavLink>
            </nav>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold">Suporte</h3>
            <nav className="flex flex-col space-y-2">
              <NavLink href="/help">Central de Ajuda</NavLink>
              <NavLink href="/contact">Contato</NavLink>
              <NavLink href="/status">Status</NavLink>
              <NavLink href="/api">Documentação API</NavLink>
            </nav>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="font-semibold">Empresa</h3>
            <nav className="flex flex-col space-y-2">
              <NavLink href="/about">Sobre Nós</NavLink>
              <NavLink href="/blog">Blog</NavLink>
              <NavLink href="/careers">Carreiras</NavLink>
              <NavLink href="/privacy">Privacidade</NavLink>
            </nav>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-muted-foreground text-sm">
            © 2024 RestaurantOS. Todos os direitos reservados.
          </p>
          <div className="flex space-x-6 text-sm">
            <NavLink href="/terms">Termos de Uso</NavLink>
            <NavLink href="/privacy">Política de Privacidade</NavLink>
            <NavLink href="/cookies">Cookies</NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}