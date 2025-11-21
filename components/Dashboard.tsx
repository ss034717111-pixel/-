
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, ComposedChart, Line, Area } from 'recharts';
import { Zap, TrendingDown, Award, Leaf, Factory, BrainCircuit, BarChart3 } from 'lucide-react';

// Enhanced Data: Includes AI Prediction
const intensityData = [
  { month: '1月', actual: 1.54, predicted: null },
  { month: '3月', actual: 1.52, predicted: null },
  { month: '5月', actual: 1.49, predicted: null },
  { month: '7月', actual: 1.46, predicted: null }, // Current
  { month: '9月', actual: null, predicted: 1.38 }, // AI Forecast
  { month: '11月', actual: null, predicted: 1.31 }, // AI Forecast Target
  { month: '12月', actual: null, predicted: 1.27 }, // AI Forecast Best Case
];

// Data from Page 52: Annual Benefit Breakdown
const savingsData = [
  { name: '漏氣檢查 (Leak Detection)', value: 3303417, color: '#ef4444' },
  { name: '空壓機汰換 (Air Comp)', value: 1996280, color: '#f59e0b' },
  { name: '設備關機 (Shutdown)', value: 844248, color: '#10b981' },
  { name: '熱泵 (Heat Pump)', value: 733816, color: '#3b82f6' },
  { name: '空調控溫 (AC Control)', value: 639567, color: '#6366f1' },
  { name: '契約/電價優化', value: 621071, color: '#8b5cf6' },
  { name: 'LED汰換', value: 339117, color: '#ec4899' },
];

const StatCard: React.FC<{ title: string; value: string; subtext: string; icon: React.ReactNode; color: string }> = ({ title, value, subtext, icon, color }) => (
  <div className={`bg-white p-6 rounded-xl shadow-md border-l-4 ${color}`}>
    <div className="flex items-center justify-between mb-4">
      <div className="p-3 bg-slate-50 rounded-full text-slate-600">
        {icon}
      </div>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
    <p className="text-xs text-slate-400 mt-2">{subtext}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            龍潭廠區能源監控儀表板
            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full border border-blue-200">
              AI Level 4: 數據分析與預測
            </span>
          </h2>
          <p className="text-slate-500">專案主題：降低龍潭廠區能源消耗 (友永圈)</p>
        </div>
        <div className="mt-4 md:mt-0 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-lg">
          <Award className="w-5 h-5" />
          <span className="font-bold">KPI 目標: 能源密集度下降 10%</span>
        </div>
      </div>

      {/* AI Insight Section (New) */}
      <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-xl flex items-start gap-4">
        <div className="bg-indigo-600 p-2 rounded-lg text-white mt-1 shrink-0">
          <BrainCircuit className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-indigo-900 text-lg">YoYo AI 趨勢分析與預測 (Level 4)</h3>
          <p className="text-indigo-700 mt-1 leading-relaxed">
            根據目前的改善速率，AI 預測 2025 年底能源密集度將降至 <span className="font-bold">1.27</span>，
            優於設定目標 (1.31)。其中，「空壓系統改善」與「熱泵導入」貢獻最大。
            建議持續監控「設備關機 SOP」落實度，以確保預測準確性。
          </p>
        </div>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard 
          title="預估年節省電費" 
          value="NT$ 8,496,488" 
          subtext="達成率 100% (專案預估)" 
          icon={<Zap className="w-6 h-6" />}
          color="border-l-yellow-500"
        />
        <StatCard 
          title="預估年減碳排" 
          value="858 公噸 CO2e" 
          subtext="相當於 1 台機車環島 9,750 圈" 
          icon={<Leaf className="w-6 h-6" />}
          color="border-l-emerald-500"
        />
        <StatCard 
          title="能源密集度 (AI預測)" 
          value="1.27 度/個" 
          subtext="預計 12 月達成最佳值" 
          icon={<Factory className="w-6 h-6" />}
          color="border-l-blue-500"
        />
        <StatCard 
          title="改善提案數" 
          value="9 項" 
          subtext="涵蓋空壓、電力、熱水、照明等" 
          icon={<TrendingDown className="w-6 h-6" />}
          color="border-l-purple-500"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left: Energy Intensity Forecast Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-700 mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-600" /> 能源密集度：現況與預測 (AI Forecast)
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={intensityData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <YAxis domain={[1.2, 1.6]} tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                  labelStyle={{color: '#64748b'}}
                />
                <Legend />
                {/* Actual Data Line */}
                <Line type="monotone" dataKey="actual" name="實際值" stroke="#059669" strokeWidth={3} dot={{r: 4}} />
                {/* Predicted Data Line (Dashed) */}
                <Line type="monotone" dataKey="predicted" name="AI 預測值" stroke="#6366f1" strokeWidth={3} strokeDasharray="5 5" dot={{r: 4}} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-xs text-slate-400 mt-2">虛線代表 AI 根據改善專案進度推算的未來趨勢</p>
        </div>

        {/* Right: Savings Breakdown */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-700 mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" /> 節能效益佔比 (元/年)
          </h3>
          <div className="h-80 flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={savingsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {savingsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => `NT$ ${value.toLocaleString()}`}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Legend iconType="circle" layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{fontSize: '12px'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Ongoing Projects Status */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-700 mb-4">重點專案執行狀態</h3>
        <div className="space-y-4">
          {[
            { name: '空壓機汰換 & 抓漏 (Avengers)', status: '100%', color: 'bg-red-500', note: '已完成，效益顯著' },
            { name: '契約容量調整 (138-1號)', status: '80%', color: 'bg-purple-500', note: '台電審核中，預計12月完成' },
            { name: '全廠 LED 換裝', status: '70%', color: 'bg-pink-500', note: '持續進行中' },
            { name: '宿舍熱泵安裝', status: '100%', color: 'bg-blue-500', note: '已完工驗收' },
          ].map((project, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <div className="w-1/3 font-medium text-slate-700">{project.name}</div>
              <div className="flex-1 bg-slate-100 rounded-full h-2.5">
                <div className={`h-2.5 rounded-full ${project.color}`} style={{ width: project.status }}></div>
              </div>
              <div className="w-12 text-sm font-bold text-right">{project.status}</div>
              <div className="w-1/4 text-xs text-slate-400 text-right hidden md:block">{project.note}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
