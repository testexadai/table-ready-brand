import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Star, Clock, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// Mock data for demonstration
const restaurant = {
  name: "Pizzaria do João",
  rating: 4.8,
  deliveryTime: "30-45 min",
  address: "Rua das Flores, 123 - Centro",
  phone: "(11) 99999-9999"
};

const categories = [
  { id: "pizzas", name: "Pizzas", count: 12 },
  { id: "bebidas", name: "Bebidas", count: 8 },
  { id: "sobremesas", name: "Sobremesas", count: 5 },
  { id: "entradas", name: "Entradas", count: 6 }
];

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  popular?: boolean;
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Pizza Margherita",
    description: "Molho de tomate, mussarela, manjericão fresco e azeite",
    price: 45.90,
    category: "pizzas",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop",
    popular: true
  },
  {
    id: 2,
    name: "Pizza Calabresa",
    description: "Molho de tomate, mussarela, calabresa e cebola",
    price: 52.00,
    category: "pizzas",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop"
  },
  {
    id: 3,
    name: "Pizza Portuguesa",
    description: "Molho de tomate, mussarela, presunto, ovos, ervilha e cebola",
    price: 48.50,
    category: "pizzas",
    image: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=300&h=200&fit=crop"
  },
  {
    id: 4,
    name: "Coca-Cola 350ml",
    description: "Refrigerante gelado",
    price: 6.00,
    category: "bebidas",
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=300&h=200&fit=crop"
  },
  {
    id: 5,
    name: "Pudim de Leite",
    description: "Sobremesa tradicional da casa",
    price: 12.00,
    category: "sobremesas",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&h=200&fit=crop"
  }
];

export default function PublicMenu() {
  const [selectedCategory, setSelectedCategory] = useState("pizzas");
  const [cart, setCart] = useState<MenuItem[]>([]);

  const filteredItems = menuItems.filter(item => item.category === selectedCategory);

  const addToCart = (item: MenuItem) => {
    setCart([...cart, item]);
    toast.success(`${item.name} adicionado ao carrinho!`);
  };

  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">{restaurant.name}</h1>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{restaurant.rating}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{restaurant.deliveryTime}</span>
                </div>
              </div>
            </div>
            
            {cart.length > 0 && (
              <Button className="relative">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Ver Carrinho ({cart.length})
                <Badge className="absolute -top-2 -right-2 h-6 w-6 text-xs p-0 flex items-center justify-center">
                  {cart.length}
                </Badge>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Restaurant Info */}
      <section className="bg-muted/30 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span>{restaurant.address}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>{restaurant.phone}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Categories */}
          <aside className="lg:w-64">
            <div className="sticky top-32">
              <h2 className="font-semibold mb-4">Categorias</h2>
              <nav className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{category.name}</span>
                      <span className="text-xs opacity-70">({category.count})</span>
                    </div>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Menu Items */}
          <main className="flex-1">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-6 capitalize">
                  {categories.find(c => c.id === selectedCategory)?.name}
                </h2>
              </div>

              <div className="grid gap-6">
                {filteredItems.map((item) => (
                  <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow">
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-48 h-48 md:h-32">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 p-6">
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center space-x-2">
                              <h3 className="font-semibold text-lg">{item.name}</h3>
                              {item.popular && (
                                <Badge variant="success" className="text-xs">
                                  Popular
                                </Badge>
                              )}
                            </div>
                            <span className="text-xl font-bold text-primary">
                              R$ {item.price.toFixed(2)}
                            </span>
                          </div>
                          <p className="text-muted-foreground mb-4">
                            {item.description}
                          </p>
                          <Button 
                            onClick={() => addToCart(item)}
                            className="w-full md:w-auto"
                          >
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Adicionar ao Carrinho
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Cart Summary (Fixed bottom on mobile) */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 md:hidden">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold">Total: R$ {cartTotal.toFixed(2)}</span>
            <span className="text-sm text-muted-foreground">{cart.length} itens</span>
          </div>
          <Button className="w-full">
            Finalizar Pedido
          </Button>
        </div>
      )}
    </div>
  );
}