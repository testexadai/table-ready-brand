import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/ui/nav-link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">R</span>
            </div>
            <span className="font-bold text-xl">RestaurantOS</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink href="/">Início</NavLink>
            <NavLink href="/features">Funcionalidades</NavLink>
            <NavLink href="/pricing">Preços</NavLink>
            <NavLink href="/contact">Contato</NavLink>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <NavLink href="/login">Entrar</NavLink>
            <Button>Teste Grátis</Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 animate-fade-in">
            <nav className="flex flex-col space-y-2">
              <NavLink href="/" className="py-2">Início</NavLink>
              <NavLink href="/features" className="py-2">Funcionalidades</NavLink>
              <NavLink href="/pricing" className="py-2">Preços</NavLink>
              <NavLink href="/contact" className="py-2">Contato</NavLink>
            </nav>
            <div className="flex flex-col space-y-2 pt-4 border-t border-border">
              <NavLink href="/login" className="py-2">Entrar</NavLink>
              <Button className="w-full">Teste Grátis</Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}