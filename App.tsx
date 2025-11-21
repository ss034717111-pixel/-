
import React, { useState, useEffect } from 'react';
import { LayoutDashboard, MessageSquare, Camera, Leaf, Menu, X, MonitorPlay, ChevronRight, Lock, UserCircle, ArrowRight, Share2, QrCode, AlertCircle, Sparkles } from 'lucide-react';
import Dashboard from './components/Dashboard';
import EcoChat from './components/EcoChat';
import VisualAudit from './components/VisualAudit';
import { ViewState } from './types';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);
  const [employeeId, setEmployeeId] = useState('TG-8825');
  const [qrUrl, setQrUrl] = useState('');
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    if (showQRCode) {
      // If localhost, keep empty to force user to think about URL, otherwise use window location
      const currentUrl = window.location.href;
      if (!currentUrl.includes('localhost') && !currentUrl.includes('127.0.0.1')) {
         setQrUrl(currentUrl);
      }
    }
  }, [showQRCode]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setIsGuest(false);
  };

  const handleGuestLogin = () => {
    setEmployeeId('JUDGE-DEMO');
    setIsLoggedIn(true);
    setIsGuest(true);
  };

  const NavItem = ({ view, label, icon: Icon, badge }: { view: ViewState; label: string; icon: any, badge?: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setIsMobileMenuOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative
        ${currentView === view 
          ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' 
          : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'}`}
    >
      <Icon className={`w-5 h-5 ${currentView === view ? 'text-white' : 'text-slate-400 group-hover:text-emerald-600'}`} />
      <div className="flex flex-col items-start text-left">
        <span className="font-medium">{label}</span>
        {badge && <span className={`text-[10px] uppercase tracking-wider font-bold ${currentView === view ? 'text-emerald-200' : 'text-emerald-600'}`}>{badge}</span>}
      </div>
    </button>
  );

  // ----------------------------------------------------------------------
  // Login Screen Component
  // ----------------------------------------------------------------------
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 flex items-center justify-center p-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden max-w-5xl w-full flex flex-col md:flex-row animate-in fade-in zoom-in duration-500">
          
          {/* Left: Branding */}
          <div className="md:w-1/2 bg-emerald-600 p-12 flex flex-col justify-between relative overflow-hidden text-white">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                  <Leaf className="w-7 h-7 text-emerald-600" />
                </div>
                <span className="font-bold text-2xl tracking-tight">Taigene EcoKaizen</span>
              </div>
              <h2 className="text-4xl font-bold leading-tight mb-4">
                智動節能<br />綠色永續
              </h2>
              <p className="text-emerald-100 text-lg font-light opacity-90">
                結合 Gemini AI 的力量，為台全電機打造全方位的能源管理與持續改善解決方案。
              </p>
            </div>

            {/* Decorative Circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative z-10 mt-12">
              <div className="flex items-center gap-4 text-sm font-medium text-emerald-200">
                <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> Enterprise Secured</span>
                <span className="w-1 h-1 rounded-full bg-emerald-200"></span>
                <span>Ver 2.6.0 (Lite)</span>
              </div>
            </div>
          </div>

          {/* Right: Login Form */}
          <div className="md:w-1/2 p-12 flex flex-col justify-center bg-white">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-slate-800">系統登入</h3>
              <p className="text-slate-500 mt-2">請選擇您的身份以存取系統</p>
            </div>

            <div className="space-y-6 max-w-sm mx-auto w-full">
              {/* Guest Login Button */}
              <button
                onClick={handleGuestLogin}
                className="w-full flex justify-center items-center gap-3 py-4 px-4 border-2 border-amber-400 rounded-xl shadow-lg text-lg font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-all hover:scale-[1.02] group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-[100%] group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <Sparkles className="w-5 h-5 text-amber-600" />
                <span>評審/來賓 快速體驗</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-slate-400">或 員工內部登入</span>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">工號 (ID)</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <UserCircle className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      value={employeeId}
                      onChange={(e) => setEmployeeId(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                      placeholder="例如: TG-8825"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-sm text-base font-bold text-white bg-slate-700 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-all"
                >
                  員工登入
                </button>
              </form>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-100 text-center">
               <p className="text-xs text-slate-400">
                 © 2024 台全電機股份有限公司 Taigene Electric Machinery Co., Ltd.
               </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------------------------
  // Main Application Layout
  // ----------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-[#f0fdf4] flex text-slate-800 relative animate-in fade-in duration-500">
      {/* Sidebar (Desktop) */}
      <aside 
        className={`hidden lg:flex flex-col bg-white border-r border-emerald-100 h-screen sticky top-0 transition-all duration-500 ease-in-out overflow-hidden whitespace-nowrap
        ${isPresentationMode ? 'w-0 p-0 border-none opacity-0' : 'w-72 p-6 opacity-100'}`}
      >
        <div className="flex items-center gap-3 px-2 mb-10">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200 shrink-0">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-xl text-slate-800 tracking-tight">Taigene EcoKaizen</h1>
            <p className="text-xs text-emerald-600 font-medium tracking-wider">台全節能改善 AI</p>
          </div>
        </div>

        <nav className="space-y-2 flex-1">
          <NavItem view={ViewState.DASHBOARD} label="能源監控儀表板" icon={LayoutDashboard} badge="Level 4: 預測分析" />
          <NavItem view={ViewState.AUDIT} label="抓漏復仇者聯盟" icon={Camera} badge="Level 5: 視覺辨識" />
          <NavItem view={ViewState.CHAT} label="YoYo 圈員諮詢" icon={MessageSquare} badge="Level 1 & 2: 檢索對話" />
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-100 space-y-4">
           {/* Presentation Mode Toggle */}
           <button 
            onClick={() => setIsPresentationMode(true)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
           >
             <MonitorPlay className="w-5 h-5" />
             <span className="font-medium">進入簡報模式</span>
           </button>

           {/* QR Code Share */}
           <button 
            onClick={() => setShowQRCode(true)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
           >
             <QrCode className="w-5 h-5" />
             <span className="font-medium">評審連線 (QR)</span>
           </button>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 text-white relative overflow-hidden group cursor-pointer" onClick={() => setIsLoggedIn(false)}>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                 <UserCircle className="w-8 h-8 text-slate-300" />
                 <div>
                    <p className="text-xs text-slate-400 uppercase font-bold">{isGuest ? '評審/來賓' : '目前使用者'}</p>
                    <p className="font-bold text-sm">{employeeId}</p>
                 </div>
              </div>
              <div className="text-xs text-emerald-400 mt-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Lock className="w-3 h-3" /> 點擊登出
              </div>
            </div>
            {/* Decor */}
            <Leaf className="absolute -bottom-2 -right-2 w-16 h-16 text-slate-700/50 rotate-12" />
          </div>
        </div>
      </aside>

      {/* Floating Exit Presentation Mode Button */}
      {isPresentationMode && (
        <div className="fixed bottom-6 left-6 z-50 flex items-center gap-4">
           <button 
            onClick={() => setIsPresentationMode(false)}
            className="bg-slate-800 text-white p-3 rounded-full shadow-xl hover:bg-slate-700 transition-all hover:scale-110 group relative"
            title="退出簡報模式"
          >
            <ChevronRight className="w-6 h-6" />
            <span className="absolute left-full ml-2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
              顯示選單
            </span>
          </button>

          <button 
            onClick={() => setShowQRCode(true)}
            className="bg-white text-slate-800 p-3 rounded-full shadow-xl hover:bg-slate-100 transition-all hover:scale-110 group relative"
            title="顯示 QR Code"
          >
            <QrCode className="w-6 h-6" />
             <span className="absolute left-full ml-2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
              評審掃描
            </span>
          </button>
        </div>
      )}

      {/* QR Code Modal */}
      {showQRCode && (
        <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-300" onClick={() => setShowQRCode(false)}>
          <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center relative shadow-2xl transform scale-100" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setShowQRCode(false)}
              className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4">
              <h3 className="text-2xl font-bold text-slate-800">掃描加入 EcoKaizen</h3>
              <p className="text-slate-500 mt-2 text-sm">請評審開啟相機掃描 QR Code 即時體驗</p>
            </div>

             <div className="mb-6 w-full">
              <label className="block text-left text-xs font-bold text-slate-500 mb-1.5 uppercase">連線網址 (可編輯)</label>
              <div className="relative">
                <input 
                  type="text" 
                  value={qrUrl}
                  onChange={(e) => setQrUrl(e.target.value)}
                  placeholder="請輸入部署後的網址 (例如: https://taigene.vercel.app)"
                  className="w-full p-3 pr-10 text-sm border border-slate-300 rounded-xl bg-slate-50 focus:ring-2 focus:ring-emerald-500 outline-none text-slate-700 font-medium transition-all"
                />
                <Share2 className="absolute right-3 top-3 w-4 h-4 text-slate-400" />
              </div>
              {(qrUrl.includes('localhost') || qrUrl.includes('127.0.0.1') || qrUrl === '') && (
                <div className="mt-2 p-2 bg-amber-50 border border-amber-100 rounded-lg flex items-start gap-2 text-left">
                  <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-700">
                   <span className="font-bold">注意：</span> 請輸入您部署後的公開網址 (如 Vercel)。
                  </p>
                </div>
              )}
            </div>

            <div className="bg-white p-4 rounded-2xl border-2 border-emerald-100 inline-block mb-6 shadow-inner">
               {/* Dynamic QR Code using API */}
               {qrUrl ? (
                 <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrUrl)}`} 
                  alt="Scan to connect" 
                  className="w-64 h-64 object-contain"
                 />
               ) : (
                 <div className="w-64 h-64 bg-slate-50 flex items-center justify-center text-slate-400 flex-col gap-2">
                   <QrCode className="w-8 h-8 opacity-50" />
                   <span className="text-xs">請先輸入網址</span>
                 </div>
               )}
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-slate-400 bg-slate-50 py-2 rounded-lg">
              <span className="font-mono max-w-[200px] truncate">{qrUrl || '等待輸入網址...'}</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 transition-all duration-500">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white border-b border-emerald-100 p-4 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-slate-800">EcoKaizen</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600">
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </header>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-10 bg-white pt-20 px-6 space-y-4 animate-in slide-in-from-top-10">
            <NavItem view={ViewState.DASHBOARD} label="能源監控儀表板" icon={LayoutDashboard} badge="Level 4" />
            <NavItem view={ViewState.AUDIT} label="抓漏復仇者聯盟" icon={Camera} badge="Level 5" />
            <NavItem view={ViewState.CHAT} label="YoYo 圈員諮詢" icon={MessageSquare} badge="Level 1-2" />
            <div className="pt-4 border-t border-slate-100 mt-4">
               <button onClick={() => setIsLoggedIn(false)} className="w-full py-3 text-center text-red-500 font-medium">登出系統</button>
            </div>
          </div>
        )}

        {/* Content Area */}
        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className={`mx-auto transition-all duration-500 ${isPresentationMode ? 'max-w-[1600px]' : 'max-w-7xl'}`}>
            {currentView === ViewState.DASHBOARD && <Dashboard />}
            {currentView === ViewState.CHAT && <EcoChat />}
            {currentView === ViewState.AUDIT && <VisualAudit />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
