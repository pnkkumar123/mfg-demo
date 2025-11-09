import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/StatusBadge";
import { Search, Plus } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface Order {
  id: string;
  orderNumber: string;
  sku: string;
  completed: number;
  total: number;
  status: "WIP" | "DONE" | "HOLD";
}

export default function Orders() {
  const [filter, setFilter] = useState<"ALL" | "WIP" | "DONE" | "HOLD">("ALL");
  const [orders] = useState<Order[]>([
    { id: "1", orderNumber: "MO-2025-0001", sku: "Widget-001", completed: 45, total: 100, status: "WIP" },
    { id: "2", orderNumber: "MO-2025-0002", sku: "Gadget-202", completed: 100, total: 100, status: "DONE" },
    { id: "3", orderNumber: "MO-2025-0003", sku: "Component-A5", completed: 12, total: 50, status: "HOLD" },
    { id: "4", orderNumber: "MO-2025-0004", sku: "Widget-002", completed: 78, total: 150, status: "WIP" },
  ]);

  const filteredOrders = filter === "ALL" 
    ? orders 
    : orders.filter(order => order.status === filter);

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Production Orders</h1>
          <p className="text-muted-foreground">Manage and track manufacturing orders</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Order
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search orders..." className="pl-10" />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {(["ALL", "WIP", "DONE", "HOLD"] as const).map((status) => (
            <Button
              key={status}
              variant={filter === status ? "default" : "outline"}
              onClick={() => setFilter(status)}
              className="whitespace-nowrap"
            >
              {status}
            </Button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredOrders.map((order) => (
          <Card key={order.id}>
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{order.orderNumber}</h3>
                  <p className="text-sm text-muted-foreground">{order.sku}</p>
                </div>
                <StatusBadge status={order.status} />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{order.completed} / {order.total}</span>
                </div>
                <Progress value={(order.completed / order.total) * 100} />
              </div>

              <Button variant="outline" className="w-full" size="sm">
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
