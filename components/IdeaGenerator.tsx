
import React, { useState } from 'react';
import { DEPARTMENTS, KaizenPlan } from '../types';
import { generateKaizenPlan } from '../services/geminiService';
import { Lightbulb, Loader2, Target, TrendingUp, Leaf, Percent, Sparkles } from 'lucide-react';

const IdeaGenerator: React.FC = () => {
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [focusArea, setFocusArea] = useState('空壓系統 (Air Compressor)');
  const [loading, setLoading] = useState(false);
  const [plans, setPlans] = useState<KaizenPlan[]>([]);

  const handleGenerate = async () => {
    setLoading(true);
    setPlans([]);
    try {
      const result = await generateKaizenPlan(department, focusArea);
      setPlans(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-bold mb-3 border border-purple-200">
            <Sparkles className="w-4 h-4" /> AI Level 3 & 6: 內容生成與流程自動化
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Kaizen 改善提案生成器</h2>
            <p className="text-slate-500 mt-2">針對龍潭廠各部門量身打造持續改善計畫，並<span className="font-bold text-emerald-600">預測成功率與 ROI</span>。</p>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium text-slate-700 mb-2">選擇部門</label>
          <select 
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-emerald-500 outline-none"
          >
            {DEPARTMENTS.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>
        
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium text-slate-700 mb-2">改善焦點 (Focus Area)</label>
          <select 
            value={focusArea}
            onChange={(e) => setFocusArea(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-emerald-500 outline-none"
          >
            <option value="空壓系統">空壓系統 (Air Compressor & Leaks)</option>
            <option value="電力節省">電力節省 (Machine Shutdown, LED)</option>
            <option value="空調管理">空調管理 (AC 26-28°C)</option>
            <option value="熱水系統">熱水系統 (Heat Pump)</option>
            <option value="水資源">水資源 (Water Saving)</option>
          </select>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full md:w-auto bg-slate-800 hover:bg-slate-900 text-white px-8 py-3.5 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Lightbulb className="w-5 h-5" />}
          由 YoYo 生成提案
        </button>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col animate-in slide-in-from-bottom-4" style={{animationDelay: `${index * 100}ms`}}>
            <div className={`h-2 ${plan.successRate > 80 ? 'bg-emerald-500' : 'bg-yellow-500'}`}></div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold text-slate-800 line-clamp-2 h-14">{plan.title}</h3>
                <span className={`px-2 py-1 rounded text-xs font-bold h-fit
                  ${plan.difficulty === 'Low' ? 'bg-blue-100 text-blue-700' : 
                    plan.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 
                    'bg-orange-100 text-orange-700'}`}>
                  {plan.difficulty === 'Low' ? '易' : plan.difficulty === 'Medium' ? '中' : '難'}
                </span>
              </div>
              
              <div className="flex-1 space-y-3 mb-6">
                {plan.steps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                    <div className="min-w-[20px] h-5 flex items-center justify-center bg-slate-100 rounded text-xs font-bold text-slate-500">
                      {idx + 1}
                    </div>
                    <p>{step}</p>
                  </div>
                ))}
              </div>

              {/* Predictive Stats Section */}
              <div className="mt-auto pt-4 border-t border-slate-100 space-y-3">
                {/* Success Rate */}
                <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-slate-500">
                        <Percent className="w-4 h-4" /> 成功機率
                    </div>
                    <div className="font-bold text-slate-700">{plan.successRate}%</div>
                </div>
                {/* Savings */}
                <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-slate-500">
                        <Target className="w-4 h-4" /> 預估效益
                    </div>
                    <div className="font-bold text-emerald-600">{plan.estimatedSavings}</div>
                </div>
                {/* ROI */}
                <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-slate-500">
                        <TrendingUp className="w-4 h-4" /> 預估 ROI
                    </div>
                    <div className="font-bold text-blue-600">{plan.roi}</div>
                </div>
                {/* CO2 */}
                <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-slate-500">
                        <Leaf className="w-4 h-4" /> 預估減碳
                    </div>
                    <div className="font-bold text-slate-700">{plan.co2Reduction}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {!loading && plans.length === 0 && (
        <div className="text-center py-20 bg-white/50 rounded-3xl border border-dashed border-slate-300">
          <Lightbulb className="w-16 h-16 mx-auto text-slate-300 mb-4" />
          <h3 className="text-xl font-medium text-slate-600">準備好開始 Kaizen 了嗎？</h3>
          <p className="text-slate-400 mt-2">由 YoYo 為您預測最佳改善路徑。</p>
        </div>
      )}
    </div>
  );
};

export default IdeaGenerator;
