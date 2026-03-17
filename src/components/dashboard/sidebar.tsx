import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  BarChart3,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Home,
  Menu,
  Palette,
  Settings,
  ShoppingCart,
  Users,
  LogOut,
  type LucideIcon
} from "lucide-react";

interface NavItemProps {
  name: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  collapsed: boolean;
  isActive: boolean;
}

function NavItem({ name, href, icon: Icon, badge, collapsed, isActive }: NavItemProps) {
  const content = (
    <Link
      to={href}
      aria-label={collapsed ? name : undefined}
      className={cn(
        "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
        isActive
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:text-foreground hover:bg-accent",
        collapsed && "justify-center px-0"
      )}
    >
      <Icon className="h-5 w-5 flex-shrink-0" />
      {!collapsed && (
        <>
          <span className="ml-3 flex-1">{name}</span>
          {badge && (
            <Badge variant="secondary" className="ml-2 px-2 py-0.5 text-xs">
              {badge}
            </Badge>
          )}
        </>
      )}
    </Link>
  );

  if (collapsed) {
    return (
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>{content}</TooltipTrigger>
        <TooltipContent side="right">{name}</TooltipContent>
      </Tooltip>
    );
  }

  return content;
}

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Pedidos", href: "/dashboard/orders", icon: ShoppingCart, badge: "3" },
  { name: "Reservas", href: "/dashboard/reservations", icon: Calendar },
  { name: "Menu Digital", href: "/dashboard/menu", icon: Menu },
  { name: "Relatórios", href: "/dashboard/reports", icon: BarChart3 },
  { name: "Equipe", href: "/dashboard/team", icon: Users },
];

const settings = [
  { name: "Personalização", href: "/dashboard/branding", icon: Palette },
  { name: "Configurações", href: "/dashboard/settings", icon: Settings },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation();

  const isActive = (href: string) => {
    return location.pathname === href || 
           (href !== "/dashboard" && location.pathname.startsWith(href));
  };

  return (
    <div className={cn(
      "h-screen bg-card border-r border-border flex flex-col transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">R</span>
              </div>
              <div>
                <h1 className="font-semibold text-sm">Pizzaria do João</h1>
                <p className="text-xs text-muted-foreground">Plano Professional</p>
              </div>
            </div>
          )}
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggle}
                aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
                className="h-8 w-8"
              >
                {collapsed ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <ChevronLeft className="h-4 w-4" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              {collapsed ? "Expandir menu" : "Recolher menu"}
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-3 py-4 space-y-6 overflow-y-auto">
        <nav className="space-y-1">
          {navigation.map((item) => (
            <NavItem
              key={item.name}
              {...item}
              collapsed={collapsed}
              isActive={isActive(item.href)}
            />
          ))}
        </nav>

        <Separator />

        <nav className="space-y-1">
          {!collapsed && (
            <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Configurações
            </p>
          )}
          {settings.map((item) => (
            <NavItem
              key={item.name}
              {...item}
              collapsed={collapsed}
              isActive={isActive(item.href)}
            />
          ))}
        </nav>
      </div>

      {/* User section */}
      <div className="p-3 border-t border-border">
        {collapsed ? (
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                aria-label="Sair"
                className="w-full justify-center text-muted-foreground hover:text-foreground"
              >
                <LogOut className="h-5 w-5 flex-shrink-0" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Sair</TooltipContent>
          </Tooltip>
        ) : (
          <Button
            variant="ghost"
            className="w-full justify-start text-muted-foreground hover:text-foreground"
          >
            <LogOut className="h-5 w-5 flex-shrink-0" />
            <span className="ml-3">Sair</span>
          </Button>
        )}
      </div>
    </div>
  );
}