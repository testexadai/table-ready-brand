import { useState, useEffect, useCallback } from "react";

export interface Trade {
  id: string;
  pair: string;
  type: "buy" | "sell";
  value: string;
  status: "completed" | "pending" | "failed";
  time: string;
  price: string;
}

export interface ChartPoint {
  time: string;
  value: number;
}

export const useCryptoBot = () => {
  const [balance, setBalance] = useState(42847.50);
  const [profit24h, setProfit24h] = useState(1248.12);
  const [activeBots, setActiveBots] = useState(12);
  const [volume24h, setVolume24h] = useState(128400);
  const [trades, setTrades] = useState<Trade[]>([
    { id: "#TRD-842", pair: "BTC/USDT", type: "buy", value: "0.042 BTC", status: "completed", time: "há 5 min", price: "$64,210" },
    { id: "#TRD-841", pair: "ETH/USDT", type: "sell", value: "1.25 ETH", status: "completed", time: "há 12 min", price: "$3,450" },
    { id: "#TRD-840", pair: "SOL/USDT", type: "buy", value: "25.0 SOL", status: "completed", time: "há 25 min", price: "$145.20" },
    { id: "#TRD-839", pair: "BTC/USDT", type: "sell", value: "0.015 BTC", status: "pending", time: "há 3 min", price: "$64,180" },
  ]);

  const [chartData, setChartData] = useState<ChartPoint[]>([
    { time: "00:00", value: 40200 },
    { time: "04:00", value: 41500 },
    { time: "08:00", value: 40800 },
    { time: "12:00", value: 42300 },
    { time: "16:00", value: 41900 },
    { time: "20:00", value: 43500 },
    { time: "23:59", value: 42847 },
  ]);

  const generateTrade = useCallback((): Trade => {
    const pairs = ["BTC/USDT", "ETH/USDT", "SOL/USDT", "BNB/USDT", "ADA/USDT"];
    const pair = pairs[Math.floor(Math.random() * pairs.length)];
    const type = Math.random() > 0.5 ? "buy" : "sell";
    const id = `#TRD-${Math.floor(Math.random() * 1000) + 1000}`;
    const valueNum = (Math.random() * 2).toFixed(3);
    const value = `${valueNum} ${pair.split("/")[0]}`;
    const price = `$${(Math.random() * 60000 + 1000).toLocaleString(undefined, { minimumFractionDigits: 2 })}`;

    return {
      id,
      pair,
      type,
      value,
      status: "completed",
      time: "agora mesmo",
      price
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate price movement
      const change = (Math.random() - 0.45) * 50; // Bias slightly upwards
      setBalance(prev => prev + change);
      setProfit24h(prev => prev + change * 0.1);

      // Randomly add a new trade
      if (Math.random() > 0.7) {
        const newTrade = generateTrade();
        setTrades(prev => [newTrade, ...prev.slice(0, 9)]);
      }

      // Update chart with a new point if needed (simulated for today)
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

      setChartData(prev => {
        const last = prev[prev.length - 1];
        if (last.time !== timeStr) {
          const newData = [...prev, { time: timeStr, value: balance }];
          return newData.slice(-10); // Keep last 10 points for the "live" feel
        }
        return prev;
      });

    }, 5000);

    return () => clearInterval(interval);
  }, [balance, generateTrade]);

  return {
    balance,
    profit24h,
    activeBots,
    volume24h,
    trades,
    chartData
  };
};
