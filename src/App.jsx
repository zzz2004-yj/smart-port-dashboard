import React, { useMemo, useState } from "react";
import { Ship, Crane, Truck, Leaf, Settings, Bell, RefreshCcw, Gauge, Database, Activity } from "lucide-react";

const routeRows = [
  ["中国", 115, 154, "8:10"],
  ["马来西亚", 458, 345, "9:20"],
  ["美国", 445, 443, "9:20"],
  ["中国", 445, 443, "9:20"],
  ["日本", 382, 297, "10:40"],
];

const berthRows = [
  ["3号港口", "36/650", "548/1910", "正常"],
  ["4号港口", "36/650", "548/1910", "正常"],
  ["5号港口", "30/650", "548/1910", "繁忙"],
  ["6号港口", "36/650", "548/1910", "正常"],
  ["7号港口", "36/650", "548/1910", "维护"],
];

const tabData = {
  综合态势: {
    kpis: ["560", "620", "84%", "61%"],
    chart: [4200, 4100, 3250, 3650, 3600, 3700, 4320],
    accent: "from-cyan-400 to-emerald-300",
  },
  绿色低碳: {
    kpis: ["38.6", "126", "92%", "71%"],
    chart: [3600, 3420, 3380, 3100, 2920, 2700, 2460],
    accent: "from-emerald-300 to-lime-300",
  },
  港口调度: {
    kpis: ["42", "18", "96%", "77%"],
    chart: [2500, 3100, 3450, 4020, 3910, 4200, 4680],
    accent: "from-sky-300 to-cyan-300",
  },
  设备管理: {
    kpis: ["829", "1205", "3.8%", "8.2%"],
    chart: [3000, 3280, 3120, 3520, 3840, 4020, 3980],
    accent: "from-orange-300 to-cyan-300",
  },
};

function HudPanel({ title, children, className = "" }) {
  return (
    <section className={`relative rounded-xl border border-cyan-200/20 bg-slate-950/35 p-3 shadow-[0_0_30px_rgba(34,211,238,0.12)] backdrop-blur-md ${className}`}>
      <div className="pointer-events-none absolute inset-0 rounded-xl bg-[linear-gradient(135deg,rgba(34,211,238,0.18),transparent_28%,transparent_72%,rgba(20,184,166,0.15))]" />
      <div className="absolute -left-1 top-3 h-10 w-1 rounded-r-full bg-cyan-300/80" />
      <div className="relative mb-2 flex items-center gap-2 text-sm font-semibold tracking-wide text-cyan-50">
        <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.9)]" />
        {title}
      </div>
      <div className="relative">{children}</div>
    </section>
  );
}

function ProgressBar({ label, value, number, icon }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs text-slate-200">
        <span className="flex items-center gap-1.5">{icon}{label}</span>
        <span className="font-mono text-cyan-200">{number}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-900/70 ring-1 ring-cyan-100/10">
        <div className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 shadow-[0_0_14px_rgba(45,212,191,0.55)]" style={{ width: `${value}%` }}>
          <div className="pr-1 text-right text-[10px] leading-3 text-white">{value}%</div>
        </div>
      </div>
    </div>
  );
}

function MiniChart({ values }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values.map((v, i) => {
    const x = 20 + i * 38;
    const y = 132 - ((v - min) / Math.max(1, max - min)) * 88;
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="h-44 rounded-lg bg-slate-950/35 p-2 ring-1 ring-cyan-200/10">
      <svg viewBox="0 0 280 155" className="h-full w-full overflow-visible">
        {[0, 1, 2, 3, 4].map((line) => (
          <line key={line} x1="18" x2="266" y1={30 + line * 25} y2={30 + line * 25} stroke="rgba(125,211,252,.16)" />
        ))}
        {["1月", "2月", "3月", "4月", "5月", "6月", "7月"].map((m, i) => (
          <text key={m} x={15 + i * 38} y="151" fill="rgba(226,232,240,.8)" fontSize="9">{m}</text>
        ))}
        <defs>
          <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="rgba(45,212,191,.45)" />
            <stop offset="100%" stopColor="rgba(45,212,191,0)" />
          </linearGradient>
        </defs>
        <polygon points={`20,132 ${points} 248,132`} fill="url(#chartFill)" />
        <polyline points={points} fill="none" stroke="rgb(45,212,191)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {points.split(" ").map((p, i) => {
          const [x, y] = p.split(",");
          return <circle key={i} cx={x} cy={y} r="3.5" fill="white" stroke="rgb(45,212,191)" strokeWidth="2" />;
        })}
      </svg>
    </div>
  );
}

function PortScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_54%_34%,rgba(255,204,153,.36),transparent_18%),linear-gradient(180deg,#183756_0%,#2c5b77_35%,#163045_62%,#071320_100%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-[36%] bg-[linear-gradient(180deg,rgba(19,71,93,.72),rgba(4,18,31,.92)),repeating-linear-gradient(165deg,rgba(255,255,255,.08)_0_1px,transparent_1px_18px)]" />
      <div className="absolute bottom-[23%] left-[19%] h-32 w-72 rounded-b-[52px] rounded-t-xl bg-white/90 shadow-2xl">
        <div className="absolute bottom-0 left-0 right-0 h-8 rounded-b-[52px] bg-red-800/85" />
        <div className="absolute -top-12 left-16 grid grid-cols-7 gap-1">
          {Array.from({ length: 28 }).map((_, i) => (
            <div key={i} className={`h-5 w-9 rounded-[2px] ${i % 4 === 0 ? "bg-cyan-400/70" : i % 4 === 1 ? "bg-orange-400/75" : i % 4 === 2 ? "bg-emerald-400/70" : "bg-slate-700/80"}`} />
          ))}
        </div>
      </div>
      <svg className="absolute bottom-[24%] left-[35%] h-[61%] w-[50%] overflow-visible drop-shadow-[0_22px_20px_rgba(0,0,0,.35)]" viewBox="0 0 720 520">
        <g stroke="rgba(255,157,87,.92)" strokeWidth="7" strokeLinecap="round" fill="none">
          <path d="M145 475 L300 95 L455 475" />
          <path d="M312 95 L570 60" />
          <path d="M310 95 L130 170" />
          <path d="M180 390 L420 390" />
          <path d="M232 275 L370 275" />
          <path d="M300 95 L428 182 L570 60" strokeWidth="4" />
          <path d="M300 95 L236 270 L145 475" strokeWidth="4" />
          <path d="M300 95 L374 274 L455 475" strokeWidth="4" />
        </g>
        <g fill="rgba(255,247,237,.95)">
          <rect x="256" y="88" width="90" height="26" rx="4" />
          <rect x="130" y="160" width="230" height="20" rx="4" transform="rotate(-13 130 160)" />
          <rect x="350" y="72" width="235" height="20" rx="4" transform="rotate(-6 350 72)" />
        </g>
        <g stroke="rgba(255,157,87,.68)" strokeWidth="3">
          <line x1="540" y1="67" x2="540" y2="265" />
          <rect x="526" y="265" width="28" height="28" fill="rgba(15,23,42,.75)" stroke="rgba(255,157,87,.78)" />
        </g>
      </svg>
      <svg className="absolute bottom-[28%] left-[21%] h-[36%] w-[26%] opacity-95" viewBox="0 0 420 300">
        <g stroke="rgba(255,157,87,.9)" strokeWidth="6" strokeLinecap="round" fill="none">
          <path d="M62 282 L151 78 L242 282" />
          <path d="M152 78 L344 58" />
          <path d="M152 78 L30 124" />
          <path d="M97 215 L215 215" />
          <path d="M152 78 L242 282" strokeWidth="3" />
          <path d="M152 78 L62 282" strokeWidth="3" />
        </g>
        <rect x="120" y="70" width="64" height="20" rx="3" fill="rgba(255,247,237,.95)" />
        <rect x="22" y="115" width="170" height="16" rx="3" fill="rgba(255,247,237,.9)" transform="rotate(-15 22 115)" />
        <rect x="184" y="62" width="165" height="16" rx="3" fill="rgba(255,247,237,.9)" transform="rotate(-6 184 62)" />
      </svg>
      <div className="absolute bottom-[22%] right-[18%] h-10 w-24 rounded bg-slate-100/80 shadow-lg">
        <div className="absolute -bottom-2 left-4 h-4 w-4 rounded-full bg-slate-900" />
        <div className="absolute -bottom-2 right-4 h-4 w-4 rounded-full bg-slate-900" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,.16)_58%,rgba(2,6,23,.72)_100%)]" />
    </div>
  );
}

function CornerFrame() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 rounded-[28px] border border-cyan-100/15">
      <div className="absolute left-0 top-0 h-24 w-24 rounded-tl-[28px] border-l-2 border-t-2 border-cyan-300/50" />
      <div className="absolute right-0 top-0 h-24 w-24 rounded-tr-[28px] border-r-2 border-t-2 border-cyan-300/50" />
      <div className="absolute bottom-0 left-0 h-24 w-24 rounded-bl-[28px] border-b-2 border-l-2 border-cyan-300/50" />
      <div className="absolute bottom-0 right-0 h-24 w-24 rounded-br-[28px] border-b-2 border-r-2 border-cyan-300/50" />
    </div>
  );
}

export default function SmartPortDashboard() {
  const [activeTab, setActiveTab] = useState("港口调度");
  const [autoRefresh, setAutoRefresh] = useState(true);
  const data = tabData[activeTab];

  const statusCards = useMemo(() => [
    { label: "岸桥作业", value: data.kpis[0], unit: "台次", icon: <Crane size={16} /> },
    { label: "无人集卡", value: data.kpis[1], unit: "辆", icon: <Truck size={16} /> },
    { label: "装卸效率", value: data.kpis[2], unit: "", icon: <Gauge size={16} /> },
    { label: "低碳达成", value: data.kpis[3], unit: "", icon: <Leaf size={16} /> },
  ], [data]);

  return (
    <main className="min-h-screen bg-slate-950 p-4 text-slate-100">
      <div className="relative mx-auto aspect-[16/9] min-h-[680px] max-w-[1440px] overflow-hidden rounded-[28px] bg-slate-900 shadow-2xl ring-1 ring-cyan-100/20">
        <PortScene />
        <CornerFrame />

        <header className="relative z-10 flex h-16 items-center justify-between px-8">
          <div className="flex items-center gap-3 text-xs text-cyan-100/85">
            <Database size={16} />
            <span>数字孪生港区 · 实时运行</span>
          </div>
          <div className="absolute left-1/2 top-0 -translate-x-1/2 rounded-b-2xl border-x border-b border-cyan-200/25 bg-slate-950/50 px-16 py-2 text-center shadow-[0_0_24px_rgba(103,232,249,.18)] backdrop-blur-md">
            <h1 className="bg-gradient-to-r from-cyan-100 via-white to-cyan-200 bg-clip-text text-2xl font-black tracking-[0.18em] text-transparent">智慧港口一体化平台</h1>
            <div className="mx-auto mt-1 h-[2px] w-32 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
          </div>
          <div className="flex items-center gap-3 text-xs text-cyan-100/85">
            <button className="rounded-lg border border-cyan-200/20 bg-cyan-200/10 px-3 py-1 hover:bg-cyan-200/20" onClick={() => setAutoRefresh(!autoRefresh)}>
              <RefreshCcw className={`mr-1 inline ${autoRefresh ? "animate-spin" : ""}`} size={14} />
              {autoRefresh ? "自动刷新" : "手动模式"}
            </button>
            <Bell size={16} />
            <Settings size={16} />
            <span>17:34:45</span>
          </div>
        </header>

        <div className="relative z-10 grid h-[calc(100%-116px)] grid-cols-[360px_1fr_360px] gap-5 px-6 pb-2">
          <aside className="space-y-4">
            <HudPanel title="国际航线到港情况">
              <table className="w-full text-left text-xs">
                <thead className="bg-cyan-100/10 text-cyan-100">
                  <tr>
                    <th className="px-2 py-2 font-medium">国家地区</th>
                    <th className="px-2 py-2 font-medium">来港地</th>
                    <th className="px-2 py-2 font-medium">目的地</th>
                    <th className="px-2 py-2 font-medium">到港时间</th>
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((row, i) => (
                    <tr key={i} className="border-b border-cyan-100/10 odd:bg-white/5">
                      {row.map((cell) => <td key={cell} className="px-2 py-2 text-slate-100/90">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </HudPanel>

            <HudPanel title="获货人员储备">
              <ProgressBar label="卸载人员" number="560" value={84} icon={<Ship size={13} className="text-cyan-300" />} />
            </HudPanel>

            <HudPanel title="获货车位情况">
              <ProgressBar label="卸载车位" number="620" value={61} icon={<Truck size={13} className="text-cyan-300" />} />
            </HudPanel>

            <HudPanel title="泊位总览" className="min-h-[210px]">
              <table className="w-full text-xs">
                <thead className="text-cyan-100/90">
                  <tr className="border-b border-cyan-200/15">
                    <th className="py-2 text-left font-medium">位置</th>
                    <th className="py-2 text-left font-medium">船舶</th>
                    <th className="py-2 text-left font-medium">车位</th>
                    <th className="py-2 text-left font-medium">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {berthRows.map((row) => (
                    <tr key={row[0]} className="border-b border-cyan-100/10">
                      <td className="py-2 text-slate-100">{row[0]}</td>
                      <td className="py-2 text-cyan-200">⚓ {row[1]}</td>
                      <td className="py-2 text-orange-200">🚚 {row[2]}</td>
                      <td className={`py-2 ${row[3] === "繁忙" ? "text-orange-300" : row[3] === "维护" ? "text-slate-300" : "text-emerald-300"}`}>{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </HudPanel>
          </aside>

          <section className="relative flex flex-col justify-between">
            <div className="mt-4 grid grid-cols-4 gap-3">
              {statusCards.map((card) => (
                <button key={card.label} className="rounded-2xl border border-cyan-200/15 bg-slate-950/30 p-3 text-left backdrop-blur-sm transition hover:-translate-y-1 hover:border-cyan-200/45 hover:bg-cyan-200/10">
                  <div className="flex items-center justify-between text-xs text-cyan-100/80">
                    <span>{card.label}</span>
                    <span className="text-cyan-200">{card.icon}</span>
                  </div>
                  <div className="mt-2 font-mono text-2xl font-black text-white">{card.value}<span className="ml-1 text-xs font-normal text-slate-300">{card.unit}</span></div>
                </button>
              ))}
            </div>

            <div className="mx-auto mb-8 max-w-xl rounded-2xl border border-cyan-100/15 bg-slate-950/30 p-4 text-center shadow-[0_0_42px_rgba(34,211,238,.12)] backdrop-blur-sm">
              <div className={`mx-auto mb-2 h-1 w-36 rounded-full bg-gradient-to-r ${data.accent}`} />
              <p className="text-sm leading-7 text-cyan-50/90">
                当前处于 <span className="font-bold text-white">{activeTab}</span> 模块，可联动查看船舶到港、岸桥状态、无人集卡调度与吞吐趋势。
              </p>
              <div className="mt-3 flex justify-center gap-3">
                <button className="rounded-full bg-cyan-300 px-5 py-2 text-sm font-bold text-slate-950 shadow-[0_0_22px_rgba(103,232,249,.55)] hover:bg-white">开始调度</button>
                <button className="rounded-full border border-cyan-200/35 bg-slate-950/45 px-5 py-2 text-sm text-cyan-50 hover:bg-cyan-200/10">查看告警</button>
              </div>
            </div>
          </section>

          <aside className="space-y-4">
            <HudPanel title="入港船只">
              <div className="overflow-hidden rounded-lg border border-cyan-100/15 bg-slate-900/70">
                <div className="flex justify-between px-3 py-2 text-[11px] text-cyan-100">
                  <span>入港时间：22:12</span>
                  <span className="text-amber-200">预计离港时间：22:50</span>
                </div>
                <div className="relative h-28 bg-[linear-gradient(160deg,rgba(125,211,252,.7),rgba(15,23,42,.25)),repeating-linear-gradient(90deg,rgba(255,255,255,.13)_0_1px,transparent_1px_14px)]">
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-slate-900/30" />
                  <Ship className="absolute bottom-7 left-16 text-white/90" size={54} />
                  <div className="absolute bottom-2 left-3 rounded bg-black/35 px-2 py-0.5 text-[10px] text-white">N123 | 12:54T</div>
                </div>
              </div>
            </HudPanel>

            <HudPanel title="吊机运行状态">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-cyan-100/10 bg-slate-900/60 p-3">
                  <div className="h-16 rounded bg-[linear-gradient(135deg,rgba(248,113,113,.45),rgba(15,23,42,.4)),repeating-linear-gradient(90deg,rgba(255,255,255,.18)_0_2px,transparent_2px_16px)]" />
                  <div className="mt-2 flex items-end justify-between">
                    <span className="font-mono text-xl text-cyan-200">829</span>
                    <span className="font-mono text-sm text-orange-200">3.8%</span>
                  </div>
                </div>
                <div className="rounded-lg border border-cyan-100/10 bg-slate-900/60 p-3">
                  <div className="h-16 rounded bg-[linear-gradient(135deg,rgba(125,211,252,.38),rgba(15,23,42,.45)),repeating-linear-gradient(0deg,rgba(255,255,255,.16)_0_2px,transparent_2px_14px)]" />
                  <div className="mt-2 flex items-end justify-between">
                    <span className="font-mono text-xl text-cyan-200">1205</span>
                    <span className="font-mono text-sm text-cyan-200">8.2%</span>
                  </div>
                </div>
              </div>
            </HudPanel>

            <HudPanel title="港口吞吐">
              <MiniChart values={data.chart} />
            </HudPanel>

            <HudPanel title="运行告警">
              <div className="space-y-2 text-xs">
                {["4号岸桥负载偏高，建议切换任务队列", "7号泊位处于维护窗口，已暂停派车", "新能源集卡电量低于20%，已加入换电队列"].map((msg, i) => (
                  <div key={msg} className="flex items-start gap-2 rounded-lg bg-slate-950/35 p-2 ring-1 ring-cyan-100/10">
                    <Activity className={i === 0 ? "text-orange-300" : "text-cyan-300"} size={14} />
                    <span className="text-slate-100/85">{msg}</span>
                  </div>
                ))}
              </div>
            </HudPanel>
          </aside>
        </div>

        <nav className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 gap-3 rounded-full border border-cyan-100/20 bg-slate-950/50 px-4 py-2 shadow-[0_0_28px_rgba(34,211,238,.18)] backdrop-blur-md">
          {Object.keys(tabData).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative rounded-full px-6 py-2 text-sm tracking-wider transition ${activeTab === tab ? "bg-cyan-200 text-slate-950 shadow-[0_0_18px_rgba(103,232,249,.65)]" : "text-cyan-50 hover:bg-cyan-100/10"}`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
    </main>
  );
}
