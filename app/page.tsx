"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Region = "global" | "australia" | "nigeria";

export default function Home() {
  const [region, setRegion] = useState<Region>("global");

  const [clusters, setClusters] = useState<any[]>([]);
  const [chartData, setChartData] = useState<any[]>([]);

  const [system, setSystem] = useState({
    solar: 0,
    usage: 0,
    battery: 0,
  });

  const [economy, setEconomy] = useState({
    activityIndex: 0,
    activeBusinesses: 0,
  });

  // ⚡ DIGITAL TWIN LOOP
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/api/system");
      const data = await res.json();

      setSystem({
        solar: data.solar,
        usage: data.usage,
        battery: data.battery,
      });

      setClusters([...data.clusters]);
      setEconomy({ ...data.economy });

      setChartData((prev) => {
        const updated = [
          ...prev,
          {
            time: new Date().toLocaleTimeString(),
            solar: data.solar,
            usage: data.usage,
            activityIndex: data.economy.activityIndex,
          },
        ];
        return updated.slice(-15);
      });
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  // 🎨 DARK THEMES
  const theme =
    region === "australia"
      ? "bg-[#0b1f3a] text-white"
      : region === "nigeria"
      ? "bg-[#0b2e13] text-white"
      : "bg-gray-100";

  const cardTheme =
    region === "australia"
      ? "bg-[#102a4d]"
      : region === "nigeria"
      ? "bg-[#0f3d1f]"
      : "bg-white";

  return (
    <main className={`p-6 min-h-screen space-y-6 transition ${theme}`}>

      {/* 🧠 HEADER (UNCHANGED) */}
      <div className={`${cardTheme} p-4 rounded-xl shadow space-y-2`}>
        <h1 className="text-3xl font-bold">
          🧠 Digital Twin Nano-Grid Energy System (AU 🇦🇺 + NG 🇳🇬)
        </h1>

        <h2 className="text-lg font-semibold opacity-90">
          Cluster-Based Load Balancing, Resilience Modelling & Socio-Economic Energy Access
        </h2>

        <p className="text-sm opacity-80">
          This research develops a digital twin simulation of decentralized nano-grid systems across two contrasting environments: Australia (resilient renewable microgrids in remote communities exposed to extreme weather conditions) and Nigeria (energy access and affordability challenges driven by unreliable grid supply and diesel dependency). The model evaluates cluster-based energy distribution, battery storage dynamics, and socio-economic night-time activity patterns to support scalable smart grid design.
        </p>
      </div>

      {/* 🌍 CLICKABLE SIMULATION LAYERS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* 🇦🇺 AUSTRALIA (CLICKABLE QUOTE) */}
        <div
          onClick={() => setRegion("australia")}
          className={`cursor-pointer p-4 rounded-xl shadow border transition ${
            region === "australia" ? "border-blue-400" : "border-transparent"
          } ${cardTheme}`}
        >
          <p className="font-bold text-blue-300">
            🇦🇺 Australia Simulation Layer
          </p>

          <p className="text-sm opacity-90 mt-2">
            Focus: remote microgrids, renewable integration, extreme weather resilience, and grid stability under high solar penetration.
          </p>

          <p className="mt-3 text-sm text-blue-200">
            ⚡ Objective: Grid resilience & blackout prevention <br />
            🌪️ Stress Factor: Extreme weather variability <br />
            🔋 System Type: Remote renewable microgrid
          </p>
        </div>

        {/* 🇳🇬 NIGERIA (CLICKABLE QUOTE) */}
        <div
          onClick={() => setRegion("nigeria")}
          className={`cursor-pointer p-4 rounded-xl shadow border transition ${
            region === "nigeria" ? "border-green-400" : "border-transparent"
          } ${cardTheme}`}
        >
          <p className="font-bold text-green-300">
            🇳🇬 Nigeria Simulation Layer
          </p>

          <p className="text-sm opacity-90 mt-2">
            Focus: energy poverty, diesel displacement, affordability, and decentralized solar access for residential communities.
          </p>

          <p className="mt-3 text-sm text-green-200">
            ⚡ Objective: Energy access & affordability <br />
            ⛽ Stress Factor: Diesel dependency & grid instability <br />
            🔋 System Type: Community nano-grid clusters
          </p>
        </div>
      </div>

      {/* ⚡ SYSTEM */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <Box title="☀️ Solar" value={`${system.solar} kW`} />
        <Box title="⚡ Usage" value={`${system.usage} kW`} />
        <Box title="🔋 Battery" value={`${system.battery}%`} />
      </div>

      {/* 🌙 ECONOMY */}
      <div className={`${cardTheme} p-4 rounded-xl shadow`}>
        <h2 className="text-xl font-bold">🌙 Socio-Economic Activity</h2>

        <div className="grid grid-cols-2 gap-4 mt-2">
          <div className="p-4 bg-black/20 rounded-xl">
            Activity Index: {economy.activityIndex}
          </div>

          <div className="p-4 bg-black/20 rounded-xl">
            Active Zones: {economy.activeBusinesses}
          </div>
        </div>
      </div>

      {/* 🔋 CLUSTERS */}
      <div>
        <h2 className="text-xl font-bold mb-2">🔋 Energy Clusters (Homes)</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {clusters.map((c) => (
            <div key={c.id} className={`${cardTheme} p-4 rounded-xl shadow`}>
              <h3 className="font-bold">Cluster {c.id}</h3>

              <p>🏠 Homes: {c.homes}</p>
              <p>🔋 Battery: {c.battery}%</p>

              <p
                className={`mt-2 font-semibold ${
                  c.battery < 30 ? "text-red-400" : "text-green-300"
                }`}
              >
                {c.battery < 30 ? "Stress Zone ⚠️" : "Stable 🟢"}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 📊 CHART */}
      <div className={`${cardTheme} p-4 rounded-xl shadow`}>
        <h2 className="font-bold mb-2">
          📊 Digital Twin Energy Correlation
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="solar" stroke="#fbbf24" />
            <Line type="monotone" dataKey="usage" stroke="#f87171" />
            <Line type="monotone" dataKey="activityIndex" stroke="#a78bfa" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </main>
  );
}

// 🧱 CARD
function Box({ title, value }: any) {
  return (
    <div className="p-4 rounded-xl shadow bg-white/10 backdrop-blur">
      <p className="opacity-70">{title}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}