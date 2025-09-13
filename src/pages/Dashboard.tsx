import { useState } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Navbar } from "@/components/dashboard/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingCart, 
  Users, 
  Calendar,
  Clock,
  Eye
} from "lucide-react";

const stats = [
  {
    title: "Receita Total",
    value: "R$ 12.847",
    change: "+12.5%",
    trend: "up" as const,
    icon: DollarSign,
    description: "vs. mês anterior"
  },
  {
    title: "Pedidos",
    value: "148",
    change: "+8.2%",
    trend: "up" as const,
    icon: ShoppingCart,
    description: "este mês"
  },
  {
    title: "Clientes",
    value: "89",
    change: "-2.1%",
    trend: "down" as const,
    icon: Users,
    description: "clientes ativos"
  },
  {
    title: "Visualizações",
    value: "2.847",
    change: "+18.7%",
    trend: "up" as const,
    icon: Eye,
    description: "no menu digital"
  }
];

const recentOrders = [
  { id: "#001", customer: "Maria Silva", items: "Pizza Margherita, Coca-Cola", value: "R$ 45,90", status: "preparing", time: "há 5 min" },
  { id: "#002", customer: "João Santos", items: "Pizza Calabresa, Guaraná", value: "R$ 52,00", status: "ready", time: "há 12 min" },
  { id: "#003", customer: "Ana Costa", items: "Pizza Portuguesa, Suco", value: "R$ 48,50", status: "delivered", time: "há 25 min" },
  { id: "#004", customer: "Pedro Lima", items: "Pizza Quatro Queijos", value: "R$ 55,00", status: "pending", time: "há 3 min" },
];

const getStatusVariant = (status: string) => {
  switch (status) {
    case "pending": return "secondary";
    case "preparing": return "warning";
    case "ready": return "success";
    case "delivered": return "outline";
    default: return "secondary";
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case "pending": return "Pendente";
    case "preparing": return "Preparando";
    case "ready": return "Pronto";
    case "delivered": return "Entregue";
    default: return status;
  }
};

export default function Dashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-background">
      <Sidebar 
        collapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Boa tarde, João!</h1>
                <p className="text-muted-foreground">
                  Aqui está um resumo do seu estabelecimento hoje.
                </p>
              </div>
              <Button>Ver Relatório Completo</Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <Card key={stat.title} className="border-border hover:shadow-md transition-shadow">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <stat.icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground mt-1">
                      {stat.trend === "up" ? (
                        <TrendingUp className="h-3 w-3 text-success" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-destructive" />
                      )}
                      <span className={stat.trend === "up" ? "text-success" : "text-destructive"}>
                        {stat.change}
                      </span>
                      <span>{stat.description}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent Orders */}
              <Card className="border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Pedidos Recentes</CardTitle>
                    <Badge variant="secondary">4 novos</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">{order.id}</span>
                            <Badge variant={getStatusVariant(order.status)} className="text-xs">
                              {getStatusLabel(order.status)}
                            </Badge>
                          </div>
                          <p className="text-sm font-medium">{order.customer}</p>
                          <p className="text-xs text-muted-foreground">{order.items}</p>
                        </div>
                        <div className="text-right space-y-1">
                          <p className="font-medium">{order.value}</p>
                          <p className="text-xs text-muted-foreground flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {order.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-border">
                    <Button variant="outline" className="w-full">
                      Ver Todos os Pedidos
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Ações Rápidas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start" variant="outline">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Novo Pedido Manual
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Calendar className="mr-2 h-4 w-4" />
                    Nova Reserva
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Users className="mr-2 h-4 w-4" />
                    Adicionar Cliente
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Eye className="mr-2 h-4 w-4" />
                    Visualizar Menu Público
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}