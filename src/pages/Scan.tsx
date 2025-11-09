import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/StatusBadge";
import { Camera, Barcode, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface ScanLog {
  id: string;
  timestamp: string;
  orderNumber: string;
  quantity: number;
  status: "START" | "END" | "SCRAP";
}

export default function Scan() {
  const [station] = useState("Assembly Line 1");
  const [orderNumber, setOrderNumber] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [status, setStatus] = useState<"START" | "END" | "SCRAP">("START");
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<ScanLog[]>([
    { id: "1", timestamp: "10:45 AM", orderNumber: "MO-2025-0001", quantity: 10, status: "START" },
    { id: "2", timestamp: "11:30 AM", orderNumber: "MO-2025-0001", quantity: 8, status: "END" },
    { id: "3", timestamp: "12:15 PM", orderNumber: "MO-2025-0002", quantity: 5, status: "START" },
  ]);

  const handleLogScan = async () => {
    if (!orderNumber || !quantity) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newLog: ScanLog = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      orderNumber,
      quantity: parseInt(quantity),
      status,
    };

    setLogs([newLog, ...logs].slice(0, 5));
    toast.success("Scan logged successfully");
    setOrderNumber("");
    setQuantity("1");
    setLoading(false);
  };

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Scan Station QR</h1>
        <p className="text-muted-foreground">Log production events at your station</p>
      </div>

      {/* Camera Viewport Mock */}
      <Card>
        <CardContent className="p-0">
          <div className="relative aspect-video bg-muted flex items-center justify-center">
            <Camera className="h-16 w-16 text-muted-foreground" />
            <div className="absolute inset-4 border-2 border-primary rounded-lg opacity-50" />
          </div>
        </CardContent>
      </Card>

      {/* Station Info */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Station:</span>
            <span className="text-primary font-semibold">{station}</span>
          </div>
        </CardContent>
      </Card>

      {/* Scan Form */}
      <Card>
        <CardHeader>
          <CardTitle>Log Production Event</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="order">Order Number</Label>
            <div className="flex gap-2">
              <Input
                id="order"
                placeholder="MO-2025-0001"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
              />
              <Button variant="outline" size="icon">
                <Barcode className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Event Type</Label>
            <div className="flex gap-2">
              {(["START", "END", "SCRAP"] as const).map((type) => (
                <Button
                  key={type}
                  variant={status === type ? "default" : "outline"}
                  onClick={() => setStatus(type)}
                  className="flex-1"
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>

          <Button onClick={handleLogScan} className="w-full" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Log Scan
          </Button>
        </CardContent>
      </Card>

      {/* Recent Scans */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Scans</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {logs.map((log) => (
              <div key={log.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium text-sm">{log.orderNumber}</p>
                  <p className="text-xs text-muted-foreground">{log.timestamp}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold">{log.quantity}</span>
                  <StatusBadge status={log.status} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
