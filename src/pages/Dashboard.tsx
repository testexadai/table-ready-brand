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
  Zap,
  Activity,
  Clock,
  ArrowUpRight,
  Plus,
  Wallet
} from "lucide-react";
import {
  Area,
  AreaChart,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { useCryptoBot } from "@/hooks/use-crypto-bot";

const getStatusVariant = (status: string) => {
  switch (status) {
    case "pending": return "secondary";
    case "completed": return "success";
    case "failed": return "destructive";
    default: return "secondary";
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case "pending": return "Pendente";
    case "completed": return "Concluído";
    case "failed": return "Falhou";
    default: return status;
  }
};

export default function Dashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { balance, profit24h, activeBots, volume24h, trades, chartData } = useCryptoBot();

  const stats = [
    {
      title: "Saldo Total",
      value: `$${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: "+12.5%",
      trend: "up" as const,
      icon: Wallet,
      description: "nas últimas 24h"
    },
    {
      title: "Lucro 24h",
      value: `${profit24h >= 0 ? "+" : ""}$${profit24h.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: "+8.2%",
      trend: profit24h >= 0 ? "up" as const : "down" as const,
      icon: TrendingUp,
      description: "performance diária"
    },
    {
      title: "Bots Ativos",
      value: `${activeBots} / 15`,
      change: "Estável",
      trend: "up" as const,
      icon: Zap,
      description: "capacidade atual"
    },
    {
      title: "Volume 24h",
      value: `$${(volume24h / 1000).toFixed(1)}k`,
      change: "+18.7%",
      trend: "up" as const,
      icon: Activity,
      description: "volume de trading"
    }
  ];

  return (
    <div className="flex h-screen bg-background text-foreground">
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
                <h1 className="text-3xl font-bold">Bem-vindo, Trader!</h1>
                <p className="text-muted-foreground">
                  Sua frota de bots está operando conforme o esperado.
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline">Exportar Dados</Button>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="mr-2 h-4 w-4" /> Novo Bot
                </Button>
              </div>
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

            {/* Performance Chart */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Performance do Portfólio (24h)</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px] w-full pt-4">
                <ChartContainer
                  config={{
                    value: {
                      label: "Valor (USD)",
                      color: "hsl(var(--primary))",
                    },
                  }}
                  className="h-full w-full"
                >
                  <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="time"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    />
                    <YAxis
                      hide
                      domain={['dataMin - 500', 'dataMax + 500']}
                    />
                    <Tooltip content={<ChartTooltipContent />} />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorValue)"
                    />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Recent Trades */}
              <Card className="lg:col-span-2 border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Execuções Recentes</CardTitle>
                    <Badge variant="secondary">{trades.length} trades ativos</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {trades.map((trade) => (
                      <div key={trade.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                          {trade.type === 'buy' ? (
                            <Plus className="h-5 w-5 text-success" />
                          ) : (
                            <Activity className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold">{trade.pair}</span>
                            <Badge variant={trade.type === 'buy' ? 'success' : 'default'} className="text-[10px] uppercase">
                              {trade.type}
                            </Badge>
                            <Badge variant={getStatusVariant(trade.status)} className="text-[10px]">
                              {getStatusLabel(trade.status)}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">{trade.id} • {trade.price}</p>
                        </div>
                        <div className="text-right space-y-1">
                          <p className="font-medium">{trade.value}</p>
                          <p className="text-xs text-muted-foreground flex items-center justify-end">
                            <Clock className="h-3 w-3 mr-1" />
                            {trade.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-border">
                    <Button variant="outline" className="w-full">
                      Ver Histórico Completo
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Bot Controls */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Controle de Bots</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start" variant="outline">
                    <Zap className="mr-2 h-4 w-4 text-warning" />
                    Iniciar Bot de Arbitragem
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <TrendingUp className="mr-2 h-4 w-4 text-success" />
                    Novo Bot de Tendência
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Wallet className="mr-2 h-4 w-4 text-primary" />
                    Adicionar Fundos (API)
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <ArrowUpRight className="mr-2 h-4 w-4 text-info" />
                    Configurar Webhooks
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
