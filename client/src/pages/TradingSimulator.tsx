import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { TrendingUp, TrendingDown, Plus, Minus } from "lucide-react";
import { useState } from "react";

export default function TradingSimulator() {
  const { user } = useAuth();
  const [balance, setBalance] = useState(10000);
  const [openTrades, setOpenTrades] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    pair: "EUR/USD",
    type: "buy",
    size: 1,
    entryPrice: 1.0850,
  });

  const { data: stats } = trpc.trading.getStats.useQuery();
  const { data: simulations } = trpc.trading.getSimulations.useQuery();

  const handleOpenTrade = () => {
    const newTrade = {
      id: Math.random(),
      ...formData,
      openTime: new Date(),
      currentPrice: formData.entryPrice + (Math.random() - 0.5) * 0.01,
    };
    setOpenTrades([...openTrades, newTrade]);
  };

  const closeTrade = (tradeId: number, closePrice: number) => {
    const trade = openTrades.find((t) => t.id === tradeId);
    if (trade) {
      const pnl = trade.type === "buy" 
        ? (closePrice - trade.entryPrice) * trade.size * 100000
        : (trade.entryPrice - closePrice) * trade.size * 100000;
      
      setBalance(balance + pnl);
      setOpenTrades(openTrades.filter((t) => t.id !== tradeId));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Header */}
      <div className="border-b border-blue-900/30 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-white">محاكاة التداول</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Trading Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Account Info */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="bg-slate-900/50 border-blue-800/30">
                <CardContent className="pt-6">
                  <p className="text-slate-400 text-sm">الرصيد</p>
                  <p className="text-3xl font-bold text-white">${balance.toFixed(2)}</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-900/50 border-blue-800/30">
                <CardContent className="pt-6">
                  <p className="text-slate-400 text-sm">الصفقات المفتوحة</p>
                  <p className="text-3xl font-bold text-white">{openTrades.length}</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-900/50 border-blue-800/30">
                <CardContent className="pt-6">
                  <p className="text-slate-400 text-sm">معدل الفوز</p>
                  <p className="text-3xl font-bold text-white">{stats?.winRate.toFixed(1) || 0}%</p>
                </CardContent>
              </Card>
            </div>

            {/* Open Trades */}
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white">الصفقات المفتوحة</CardTitle>
              </CardHeader>
              <CardContent>
                {openTrades.length === 0 ? (
                  <p className="text-slate-400 text-center py-8">لا توجد صفقات مفتوحة</p>
                ) : (
                  <div className="space-y-4">
                    {openTrades.map((trade) => (
                      <div key={trade.id} className="bg-slate-800/50 border border-blue-800/30 rounded-lg p-4 flex justify-between items-center">
                        <div>
                          <p className="text-white font-medium">{trade.pair}</p>
                          <p className="text-slate-400 text-sm">
                            {trade.type === "buy" ? "شراء" : "بيع"} - {trade.size} لوت
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-white">{trade.currentPrice.toFixed(4)}</p>
                          <p className="text-slate-400 text-sm">السعر الحالي</p>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => closeTrade(trade.id, trade.currentPrice + (Math.random() - 0.5) * 0.01)}
                          className="bg-red-600 hover:bg-red-700"
                        >
                          إغلاق
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Trade History */}
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white">سجل الصفقات</CardTitle>
              </CardHeader>
              <CardContent>
                {simulations && simulations.length > 0 ? (
                  <div className="space-y-2">
                    {simulations.slice(0, 5).map((sim) => (
                      <div key={sim.id} className="flex justify-between items-center py-2 border-b border-blue-800/20">
                        <span className="text-slate-300">{sim.currencyPair}</span>
                        <span className={Number(sim.profitLoss) > 0 ? "text-green-400" : "text-red-400"}>
                          ${Number(sim.profitLoss).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-400 text-center py-8">لا توجد صفقات سابقة</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Trade Form */}
          <div className="space-y-6">
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white">فتح صفقة جديدة</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-slate-300 text-sm">زوج العملات</label>
                  <select
                    value={formData.pair}
                    onChange={(e) => setFormData({ ...formData, pair: e.target.value })}
                    className="w-full bg-slate-800 border border-blue-800/30 rounded px-3 py-2 text-white mt-1"
                  >
                    <option>EUR/USD</option>
                    <option>GBP/USD</option>
                    <option>USD/JPY</option>
                    <option>AUD/USD</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-300 text-sm">نوع الصفقة</label>
                  <div className="flex gap-2 mt-1">
                    <button
                      onClick={() => setFormData({ ...formData, type: "buy" })}
                      className={`flex-1 py-2 rounded ${formData.type === "buy" ? "bg-green-600" : "bg-slate-800 border border-blue-800/30"} text-white`}
                    >
                      <TrendingUp className="w-4 h-4 inline mr-1" /> شراء
                    </button>
                    <button
                      onClick={() => setFormData({ ...formData, type: "sell" })}
                      className={`flex-1 py-2 rounded ${formData.type === "sell" ? "bg-red-600" : "bg-slate-800 border border-blue-800/30"} text-white`}
                    >
                      <TrendingDown className="w-4 h-4 inline mr-1" /> بيع
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-slate-300 text-sm">حجم اللوت</label>
                  <div className="flex gap-2 mt-1">
                    <button onClick={() => setFormData({ ...formData, size: Math.max(0.1, formData.size - 0.1) })} className="bg-slate-800 border border-blue-800/30 p-2 rounded text-white">
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      value={formData.size}
                      onChange={(e) => setFormData({ ...formData, size: parseFloat(e.target.value) })}
                      className="flex-1 bg-slate-800 border border-blue-800/30 rounded px-3 py-2 text-white"
                    />
                    <button onClick={() => setFormData({ ...formData, size: formData.size + 0.1 })} className="bg-slate-800 border border-blue-800/30 p-2 rounded text-white">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-slate-300 text-sm">سعر الدخول</label>
                  <input
                    type="number"
                    value={formData.entryPrice}
                    onChange={(e) => setFormData({ ...formData, entryPrice: parseFloat(e.target.value) })}
                    className="w-full bg-slate-800 border border-blue-800/30 rounded px-3 py-2 text-white mt-1"
                    step="0.0001"
                  />
                </div>

                <Button onClick={handleOpenTrade} className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6">
                  فتح صفقة
                </Button>
              </CardContent>
            </Card>

            {/* Statistics */}
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white text-sm">الإحصائيات</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="text-slate-400">إجمالي الصفقات</p>
                  <p className="text-white font-bold">{stats?.totalTrades || 0}</p>
                </div>
                <div>
                  <p className="text-slate-400">الصفقات الرابحة</p>
                  <p className="text-green-400 font-bold">{stats?.winningTrades || 0}</p>
                </div>
                <div>
                  <p className="text-slate-400">الصفقات الخاسرة</p>
                  <p className="text-red-400 font-bold">{stats?.losingTrades || 0}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
