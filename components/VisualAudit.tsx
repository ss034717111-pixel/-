
import React, { useState } from 'react';
import { Upload, Camera, CheckCircle, AlertTriangle, Loader2, DollarSign, Activity, ScanEye } from 'lucide-react';
import { analyzeEcoImage } from '../services/geminiService';
import { AuditResult } from '../types';

const VisualAudit: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setSelectedImage(base64);
        // Reset previous results
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalysis = async () => {
    if (!selectedImage) return;

    setAnalyzing(true);
    setError(null);

    try {
      // Extract base64 data part
      const base64Data = selectedImage.split(',')[1];
      const mimeType = selectedImage.split(';')[0].split(':')[1];
      
      const auditResult = await analyzeEcoImage(base64Data, mimeType);
      setResult(auditResult);
    } catch (err) {
      setError("分析失敗，請重試。");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-bold mb-3 border border-orange-200">
          <ScanEye className="w-4 h-4" /> AI Level 5: 自動化辨識與分類
        </div>
        <h2 className="text-2xl font-bold text-slate-800">AI 抓漏復仇者聯盟 - 全方位能源診斷</h2>
        <p className="text-slate-500 mt-2">上傳現場照片，AI 將自動偵測<span className="font-bold text-emerald-600">空壓洩漏、無效照明、設備空轉或冷氣外洩</span>。</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="space-y-4">
          <div className="border-2 border-dashed border-slate-300 rounded-2xl h-80 flex flex-col items-center justify-center bg-slate-50 relative overflow-hidden group hover:border-emerald-400 transition-colors">
            {selectedImage ? (
              <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-8 h-8" />
                </div>
                <p className="text-slate-600 font-medium">上傳現場照片</p>
                <p className="text-slate-400 text-sm mt-1">支援：漏氣、無人開燈、門窗未關、設備空轉</p>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>

          <button
            onClick={handleAnalysis}
            disabled={!selectedImage || analyzing}
            className={`w-full py-3 rounded-xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-2
              ${!selectedImage || analyzing 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                : 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-emerald-200 hover:-translate-y-1'}`}
          >
            {analyzing ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" /> AI 正在診斷能源浪費...
              </>
            ) : (
              <>
                <Upload className="w-6 h-6" /> 開始 AI 診斷
              </>
            )}
          </button>
        </div>

        {/* Results Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 h-auto min-h-[320px] overflow-y-auto">
          {!result && !analyzing && !error && (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center">
              <CheckCircle className="w-12 h-12 mb-3 opacity-20" />
              <p>診斷結果與成本分析將顯示於此</p>
            </div>
          )}

          {analyzing && (
            <div className="h-full flex flex-col items-center justify-center space-y-4">
              <div className="w-full max-w-xs bg-slate-100 rounded-full h-2.5">
                <div className="bg-emerald-500 h-2.5 rounded-full animate-[width_2s_ease-in-out_infinite]" style={{width: '80%'}}></div>
              </div>
              <p className="text-slate-500 text-sm animate-pulse">AI 正在計算潛在能源損失金額...</p>
            </div>
          )}

          {error && (
             <div className="h-full flex flex-col items-center justify-center text-red-500 text-center">
              <AlertTriangle className="w-12 h-12 mb-3" />
              <p>{error}</p>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
              {/* Score and Severity */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-slate-500 font-medium block text-xs uppercase">節能評分</span>
                  <div className={`text-3xl font-black ${
                    result.score >= 80 ? 'text-emerald-500' : result.score >= 60 ? 'text-yellow-500' : 'text-red-500'
                  }`}>
                    {result.score}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-slate-500 font-medium block text-xs uppercase">問題嚴重度</span>
                  <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold mt-1 ${
                    result.severity === 'High' ? 'bg-red-100 text-red-600' : 
                    result.severity === 'Medium' ? 'bg-yellow-100 text-yellow-600' : 
                    'bg-emerald-100 text-emerald-600'
                  }`}>
                    <Activity className="w-4 h-4" /> {result.severity === 'High' ? '高' : result.severity === 'Medium' ? '中' : '低'}
                  </div>
                </div>
              </div>

              {/* Quantitative Analysis */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex items-center gap-3 mb-1">
                   <div className="p-2 bg-white rounded-full shadow-sm text-emerald-600">
                     <DollarSign className="w-5 h-5" />
                   </div>
                   <div>
                     <p className="text-xs text-slate-500 font-bold uppercase">AI 預估年損失金額</p>
                     <p className="text-lg font-bold text-slate-800">{result.estimatedLoss}</p>
                   </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" /> 發現問題 (Issues)
                </h4>
                {result.issues.length > 0 ? (
                  <ul className="space-y-2">
                    {result.issues.map((issue, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 bg-red-50 p-2 rounded border border-red-100">
                        <span className="text-red-500 mt-0.5">•</span> {issue}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-400 italic">未發現明顯問題</p>
                )}
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" /> 改善建議 (Kaizen)
                </h4>
                <ul className="space-y-2">
                  {result.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 bg-emerald-50 p-2 rounded border border-emerald-100">
                       <span className="text-emerald-500 mt-0.5">→</span> {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VisualAudit;
