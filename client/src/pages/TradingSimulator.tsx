import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { TrendingUp, TrendingDown, Plus, Minus } from "lucide-react";

interface Trade {
  id: string;
  pair: string;
  type: "buy" | "sell";
  entryPrice: number;
  currentPrice: number;
  lotSize: number;
  profitLoss: number;
  openTime: Date;
}

export default function TradingSimulator() {
  const { user } = useAuth();
  const [trades, setTrades] = useState<Trade[]>([]);
  const [selectedPair, setSelectedPair] = useState("EUR/USD");
  const [tradeType, setTradeType] = useState<"buy" | "sell">("buy");
  const [lotSize, setLotSize] = useState(1);
  const [entryPrice, setEntryPrice] = useState(1.0850);
  const [accountBalance, setAccountBalance] = useState(10000);

  const pairs = ["EUR/USD", "GBP/USD", "USD/JPY", "AUD/USD"];

  const handleOpenTrade = () => {
    const newTrade: Trade = {
      id: Math.random().toString(),
      pair: selectedPair,
      type: tradeType,
      entryPrice,
      currentPrice: entryPrice,
      lotSize,
      profitLoss: 0,
      openTime: new Date(),
    };
    setTrades([...trades, newTrade]);
  };

  const handleCloseTrade = (tradeId: string) => {
    const trade = trades.find((t) => t.id === tradeId);
    if (trade) {
      setAccountBalance(accountBalance + trade.profitLoss);
      setTrades(trades.filter((t) => t.id !== tradeId));
    }
  };

  const updateTradePrice = (tradeId: string, newPrice: number) => {
    setTrades(
      trades.map((trade) => {
        if (trade.id === tradeId) {
          const pips = (newPrice - trade.entryPrice) / 0.0001;
          const direction = trade.type === "buy" ? 1 : -1;
          const pipValue = 10 * trade.lotSize; // Simplified calculation
          const profitLoss = pips * direction * pipValue;

          return {
            ...trade,
            currentPrice: newPrice,
            profitLoss,
          };
        }
        return trade;
      })
    );
  };

  const totalOpenProfit = trades.reduce((sum, t) => sum + t.profitLoss, 0);
  const totalEquity = accountBalance + totalOpenProfit;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Header */}
      <div className="border-b border-blue-900/30 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-white">محاكاة التداول</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Control Panel */}
          <div className="lg:col-span-1 space-y-6">
            {/* Account Stats */}
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white text-sm">حسابك</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-slate-400 text-xs">الرصيد</p>
                  <p className="text-white text-lg font-bold">
                    ${accountBalance.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-xs">الأرباح المفتوحة</p>
                  <p
                    className={`text-lg font-bold ${
                      totalOpenProfit >= 0 ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    ${totalOpenProfit.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-xs">إجمالي الأسهم</p>
                  <p className="text-white text-lg font-bold">
                    ${totalEquity.toFixed(2)}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Trade Controls */}
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white text-sm">فتح صفقة</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Pair Selection */}
                <div>
                  <label className="text-slate-300 text-sm block mb-2">
                    الزوج
                  </label>
                  <select
                    value={selectedPair}
                    onChange={(e) => setSelectedPair(e.target.value)}
                    className="w-full bg-slate-800 border border-blue-800/30 rounded px-3 py-2 text-white"
                  >
                    {pairs.map((pair) => (
                      <option key={pair} value={pair}>
                        {pair}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Trade Type */}
                <div>
                  <label className="text-slate-300 text-sm block mb-2">
                    نوع الصفقة
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setTradeType("buy")}
                      className={`flex-1 py-2 rounded font-medium transition ${
                        tradeType === "buy"
                          ? "bg-green-600 text-white"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      شراء
                    </button>
                    <button
                      onClick={() => setTradeType("sell")}
                      className={`flex-1 py-2 rounded font-medium transition ${
                        tradeType === "sell"
                          ? "bg-red-600 text-white"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      بيع
                    </button>
                  </div>
                </div>

                {/* Lot Size */}
                <div>
                  <label className="text-slate-300 text-sm block mb-2">
                    حجم اللوت
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setLotSize(Math.max(0.1, lotSize - 0.1))}
                      className="bg-slate-800 hover:bg-slate-700 text-white p-2 rounded"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      value={lotSize}
                      onChange={(e) => setLotSize(parseFloat(e.target.value))}
                      className="flex-1 bg-slate-800 border border-blue-800/30 rounded px-3 py-2 text-white text-center"
                    />
                    <button
                      onClick={() => setLotSize(lotSize + 0.1)}
                      className="bg-slate-800 hover:bg-slate-700 text-white p-2 rounded"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Entry Price */}
                <div>
                  <label className="text-slate-300 text-sm block mb-2">
                    سعر الدخول
                  </label>
                  <input
                    type="number"
                    value={entryPrice}
                    onChange={(e) => setEntryPrice(parseFloat(e.target.value))}
                    step="0.0001"
                    className="w-full bg-slate-800 border border-blue-800/30 rounded px-3 py-2 text-white"
                  />
                </div>

                {/* Open Trade Button */}
                <Button
                  onClick={handleOpenTrade}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  فتح صفقة
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Open Trades */}
          <div className="lg:col-span-3 space-y-6">
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white">
                  الصفقات المفتوحة ({trades.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {trades.length === 0 ? (
                  <p className="text-slate-400 text-center py-8">
                    لا توجد صفقات مفتوحة
                  </p>
                ) : (
                  <div className="space-y-4">
                    {trades.map((trade) => (
                      <div
                        key={trade.id}
                        className="bg-slate-800/50 border border-blue-800/30 rounded-lg p-4"
                      >
                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-4">
                          <div>
                            <p className="text-slate-400 text-sm">الزوج</p>
                            <p className="text-white font-bold">
                              {trade.pair}
                            </p>
                          </div>
                          <div>
                            <p className="text-slate-400 text-sm">النوع</p>
                            <p
                              className={`font-bold ${
                                trade.type === "buy"
                                  ? "text-green-400"
                                  : "text-red-400"
                              }`}
                            >
                              {trade.type === "buy" ? "شراء" : "بيع"}
                            </p>
                          </div>
                          <div>
                            <p className="text-slate-400 text-sm">
                              سعر الدخول
                            </p>
                            <p className="text-white font-bold">
                              {trade.entryPrice.toFixed(4)}
                            </p>
                          </div>
                          <div>
                            <p className="text-slate-400 text-sm">
                              السعر الحالي
                            </p>
                            <p className="text-white font-bold">
                              {trade.currentPrice.toFixed(4)}
                            </p>
                          </div>
                          <div>
                            <p className="text-slate-400 text-sm">اللوت</p>
                            <p className="text-white font-bold">
                              {trade.lotSize}
                            </p>
                          </div>
                          <div>
                            <p className="text-slate-400 text-sm">الربح/الخسارة</p>
                            <p
                              className={`font-bold ${
                                trade.profitLoss >= 0
                                  ? "text-green-400"
                                  : "text-red-400"
                              }`}
                            >
                              ${trade.profitLoss.toFixed(2)}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <input
                            type="number"
                            value={trade.currentPrice}
                            onChange={(e) =>
                              updateTradePrice(
                                trade.id,
                                parseFloat(e.target.value)
                              )
                            }
                            step="0.0001"
                            placeholder="السعر الجديد"
                            className="flex-1 bg-slate-700 border border-blue-800/30 rounded px-3 py-2 text-white text-sm"
                          />
                          <Button
                            onClick={() => handleCloseTrade(trade.id)}
                            className="bg-red-600 hover:bg-red-700 text-white"
                          >
                            إغلاق
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Trading Tips */}
            <Card className="bg-slate-900/50 border-blue-800/30">
              <CardHeader>
                <CardTitle className="text-white text-sm">نصائح التداول</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• استخدم أحجام لوت صغيرة عند البدء</li>
                  <li>• حدد مستويات وقف الخسارة والأرباح</li>
                  <li>• لا تتاجر برأس مال كامل</li>
                  <li>• تدرب على الصفقات الصغيرة أولاً</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
