import React, { useState, useEffect, useRef } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { 
  Building2, 
  ChevronRight, 
  CheckCircle2, 
  BarChart3, 
  FileCheck, 
  MapPin, 
  Phone, 
  Globe,
  Award,
  Users,
  ArrowRight,
  Menu,
  X,
  Calculator,
  ShieldCheck,
  Zap,
  Leaf,
  Trophy,
  TrendingUp,
  Clock,
  Timer,
  FileText,
  Layers,
  Percent,
  Lightbulb,
  Coins,
  Search,
  HelpCircle,
  Banknote,
  Receipt,
  Network,
  ArrowUpRight,
  Hash,
  Flag,
  Stamp,
  Activity,
  ClipboardCheck,
  Sparkles,
  Bot,
  Send,
  Loader2
} from 'lucide-react';

// --- Gemini API Configuration ---
const apiKey = ""; // Environment handles the key
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [view, setView] = useState('home'); 
  const [calcData, setCalcData] = useState({ projectCost: '', category: 'D' });
  const [results, setResults] = useState(null);
  
  // AI States
  const [aiReport, setAiReport] = useState(null);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', text: "Hello! I am your ✨ AI Policy Consultant. Ask me anything about FSI waivers, Stamp duty, or SGST refunds for your hotel project." }
  ]);
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const callGemini = async (prompt, systemInstruction, retries = 0) => {
    try {
      const payload = {
        contents: [{ parts: [{ text: prompt }] }],
        systemInstruction: { parts: [{ text: systemInstruction }] }
      };

      const response = await fetch(GEMINI_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        if (response.status === 429 && retries < 5) {
          const delay = Math.pow(2, retries) * 1000;
          await new Promise(r => setTimeout(r, delay));
          return callGemini(prompt, systemInstruction, retries + 1);
        }
        throw new Error("Failed to connect to AI server.");
      }

      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";
    } catch (error) {
      if (retries < 5) {
        const delay = Math.pow(2, retries) * 1000;
        await new Promise(r => setTimeout(r, delay));
        return callGemini(prompt, systemInstruction, retries + 1);
      }
      return "Error: " + error.message;
    }
  };

  const handleGenerateAiStrategy = async () => {
    if (!results) return;
    setIsGeneratingAi(true);
    setAiReport(null);

    const systemPrompt = `You are a Senior Strategic Advisor for Hotel Subsidy Solutions. 
    You are an expert in the Maharashtra Tourism Policy 2024. 
    Format your response as a professional business report using clear sections and bullet points.`;

    const userPrompt = `A hotel developer has a project with the following details:
    - Total Project Cost: ₹${calcData.projectCost} Crores
    - District Category: ${calcData.category}
    - Estimated Total Benefits: ₹${results.total} Crores
    
    Breakdown:
    - Fixed Capital Incentive: ₹${results.fci} Cr
    - Interest Subvention: ₹${results.interest} Cr
    - FSI Premium Waiver: ₹${results.fsi} Cr
    - Stamp Duty Savings: ₹${results.stamp} Cr
    
    Generate a detailed ✨ AI Strategic Advisory Report for this hotel developer. 
    Include:
    1. A strategic summary of why this specific tier/cost is advantageous.
    2. Critical next steps based on the provided 6-step roadmap.
    3. Practical advice on how to maximize the SGST refund over the next 15 years.
    4. A warning about common pitfalls in MTDC documentation.`;

    const report = await callGemini(userPrompt, systemPrompt);
    setAiReport(report);
    setIsGeneratingAi(false);
  };

  const handleSendMessage = async () => {
    if (!userInput.trim()) return;

    const newMessage = { role: 'user', text: userInput };
    setChatMessages(prev => [...prev, newMessage]);
    setUserInput("");
    setIsTyping(true);

    const systemPrompt = `You are the ✨ AI Policy Consultant for Hotel Subsidy Solutions. 
    You answer technical questions for hotel developers regarding the Maharashtra Tourism Policy 2024.
    Knowledge base: FSI waivers (upto 100%), Stamp duty waiver (100%), SGST reimbursement (capped at FCI), Industrial power rates.
    FCI Logic: Project Cost * 0.6 * Tier Multiplier (A:0, B:0.1, C:0.15, D:0.2, D+:0.25).
    Be professional, concise, and helpful. Suggest contacting 7744977447 for complex liaison.`;

    const aiResponseText = await callGemini(userInput, systemPrompt);
    setChatMessages(prev => [...prev, { role: 'assistant', text: aiResponseText }]);
    setIsTyping(false);
  };

  const calculateDetailedSavings = (e) => {
    e.preventDefault();
    const cost = parseFloat(calcData.projectCost);
    if (isNaN(cost) || cost <= 0) return;
    
    const fciMultipliers = { 'A': 0, 'B': 0.10, 'C': 0.15, 'D': 0.20, 'D+': 0.25 };
    const fciVal = cost * 0.6 * fciMultipliers[calcData.category];
    const stampDutySaving = cost * 0.06; 
    const interestSubvention = cost * 0.6 * 0.05 * 5;
    const fsiMultipliers = { 'A': 0.15, 'B': 0.12, 'C': 0.10, 'D': 0.08, 'D+': 0.05 };
    const fsiVal = cost * fsiMultipliers[calcData.category];
    const sgstPotential = fciVal; 

    const total = fciVal + stampDutySaving + fsiVal + sgstPotential + interestSubvention;

    setResults({
      fci: fciVal.toFixed(2),
      stamp: stampDutySaving.toFixed(2),
      fsi: fsiVal.toFixed(2),
      sgst: sgstPotential.toFixed(2),
      interest: interestSubvention.toFixed(2),
      total: total.toFixed(2)
    });
    setAiReport(null); // Clear old report when re-calculating
  };

  const Navigation = () => (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24 items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setView('home')}
          >
            <div className="bg-orange-600 p-2 rounded-lg shadow-lg shadow-orange-200">
              <Award className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-900 uppercase leading-none">
              Hotel Subsidy <span className="text-orange-600">Solutions</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => setView('home')} className={`text-sm font-bold transition-colors ${view === 'home' ? 'text-orange-600' : 'text-slate-600 hover:text-orange-600'}`}>Home</button>
            <button onClick={() => setView('incentives')} className={`text-sm font-bold transition-colors ${view === 'incentives' ? 'text-orange-600' : 'text-slate-600 hover:text-orange-600'}`}>Policy Benefits</button>
            <a href="tel:7744977447" className="bg-orange-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-orange-700 transition-all shadow-lg shadow-orange-100 flex items-center gap-2">
              <Phone className="w-4 h-4" /> 7744977447
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 p-6 space-y-4 shadow-2xl animate-in slide-in-from-top-2">
          <button onClick={() => { setView('home'); setIsMenuOpen(false); }} className="block w-full text-left text-lg font-bold py-2 border-b border-slate-50">Home</button>
          <button onClick={() => { setView('incentives'); setIsMenuOpen(false); }} className="block w-full text-left text-lg font-bold py-2 border-b border-slate-50">Policy Benefits</button>
          <a href="tel:7744977447" className="w-full bg-orange-600 text-white py-4 rounded-2xl font-bold mt-4 flex items-center justify-center gap-2 text-sm tracking-widest">
            <Phone className="w-5 h-5" /> 7744977447
          </a>
        </div>
      )}
    </nav>
  );

  const RoadmapSection = () => {
    const steps = [
      { id: 1, title: "Initiation", icon: <Flag />, desc: "Project feasibility study and District Classification (A to D+) audit for the hotel developer." },
      { id: 2, title: "Stamp Duty Exemption", icon: <Stamp />, desc: "100% waiver procurement before land registration or lease signing." },
      { id: 3, title: "FSI Exemption / Waiver", icon: <Layers />, desc: "Directorate NOC for premium waiver on additional buildable floors." },
      { id: 4, title: "Provisional Registration", icon: <ClipboardCheck />, desc: "Official enrollment into the 2024 Policy database to lock in incentives." },
      { id: 5, title: "Eligibility Certificate", icon: <FileCheck />, desc: "Final technical clearance post-execution for interest subvention start." },
      { id: 6, title: "Annual Incentive Delivery", icon: <Activity />, desc: "Ongoing SGST reimbursement management and utility rate tracking." }
    ];

    return (
      <section className="py-24 bg-white relative overflow-hidden border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-orange-600 font-black text-xs uppercase tracking-[0.3em] mb-4 tracking-widest leading-none">Strategic Delivery</h2>
            <p className="text-4xl lg:text-5xl font-black text-slate-950 uppercase tracking-tighter">Roadmap for the Hotel Developer</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-slate-100 -translate-x-1/2 hidden lg:block"></div>
            <div className="space-y-12 lg:space-y-0">
              {steps.map((step, index) => (
                <div key={step.id} className={`flex flex-col lg:flex-row items-center justify-center lg:h-48 group`}>
                  <div className={`w-full lg:w-1/2 flex ${index % 2 === 0 ? 'lg:justify-end lg:pr-20' : 'lg:order-2 lg:justify-start lg:pl-20'}`}>
                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 hover:border-orange-200 transition-all hover:shadow-xl hover:shadow-orange-900/5 relative w-full">
                      <p className="text-orange-600 font-black text-xs uppercase tracking-widest mb-2 leading-none">Step 0{step.id}</p>
                      <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-2">{step.title}</h3>
                      <p className="text-slate-500 font-medium italic text-sm leading-relaxed">{step.desc}</p>
                      <div className="absolute top-1/2 -right-3 w-6 h-6 bg-orange-600 rounded-full border-4 border-white lg:hidden -translate-y-1/2 shadow-lg"></div>
                    </div>
                  </div>
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-16 h-16 bg-white border-4 border-slate-100 rounded-full items-center justify-center text-orange-600 z-10 group-hover:border-orange-600 transition-all shadow-xl group-hover:scale-110">
                    {step.icon}
                  </div>
                  <div className="w-full lg:w-1/2 hidden lg:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  };

  const HomeView = () => (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 relative overflow-hidden bg-white">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-orange-50/40 skew-x-12 translate-x-32"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest mb-6 border border-green-100">
                <Trophy className="w-4 h-4" /> ₹250 Cr+ Saved For Our Clients
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-slate-950 leading-[1.05] mb-8">
                Build a Bigger Hotel with <span className="text-orange-600 italic font-serif">Direct Cash Back.</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-10 max-w-xl font-medium italic">
                Are you a <span className="text-slate-950 font-bold underline decoration-orange-500">hotel developer</span> in Maharashtra? We secure your Upto 100% FSI Waiver and full Stamp Duty Waiver within 10 working days.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex flex-col justify-center">
                  <p className="text-sm font-black text-orange-600 uppercase tracking-tighter italic">10 Day Delivery</p>
                  <p className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Guaranteed NOC</p>
                </div>
                <div className="h-12 w-px bg-slate-200"></div>
                <div className="flex flex-col justify-center">
                  <p className="text-sm font-black text-slate-400 uppercase tracking-tighter italic">Experience</p>
                  <p className="text-2xl font-black text-slate-900 tracking-tighter">40+ Projects</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] p-10 border border-slate-50 relative z-10">
                <div className="bg-orange-50 -mx-10 -mt-10 rounded-t-[3rem] p-8 border-b border-orange-100 mb-8 text-center">
                  <p className="text-orange-600 font-black text-xs uppercase tracking-widest mb-2 tracking-tighter leading-none">Policy Focus</p>
                  <p className="text-lg font-bold text-slate-800">Maharashtra Tourism Policy 2024</p>
                </div>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 shrink-0"><Building2 className="w-5 h-5" /></div>
                    <div>
                      <p className="font-black text-slate-900 uppercase text-xs">Upto 100% FSI Waiver</p>
                      <p className="text-sm font-medium text-slate-500 leading-tight">fsi exemption for hotel maharashtra secured via fast-track liaison.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 shrink-0"><Percent className="w-5 h-5" /></div>
                    <div>
                      <p className="font-black text-slate-900 uppercase text-xs">Stamp Duty Waiver</p>
                      <p className="text-sm font-medium text-slate-500 leading-tight">Save crores on land acquisition with 100% registration tax waiver.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 shrink-0"><Coins className="w-5 h-5" /></div>
                    <div>
                      <p className="font-black text-slate-900 uppercase text-xs">Interest Rate Subsidy</p>
                      <p className="text-sm font-medium text-slate-500 leading-tight">5% Term loan subvention to lower your debt burden.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Incentive Estimator */}
      <section id="calculator" className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] p-8 lg:p-16 shadow-2xl shadow-orange-900/5 border border-slate-100">
            <div className="grid lg:grid-cols-5 gap-12">
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h2 className="text-3xl font-black text-slate-950 mb-4 tracking-tighter uppercase leading-none">Incentive Estimator</h2>
                  <p className="text-slate-500 font-medium leading-relaxed italic text-sm">Calculate your FSI Waiver for hotel maharashtra and direct cash subsidy potential for a hotel developer.</p>
                </div>
                <form onSubmit={calculateDetailedSavings} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Project Investment (₹ Crores)</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 100"
                      value={calcData.projectCost}
                      onChange={(e) => setCalcData({...calcData, projectCost: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 font-bold text-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">District Tier (A-D+)</label>
                    <div className="grid grid-cols-5 gap-2">
                      {['A', 'B', 'C', 'D', 'D+'].map(cat => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCalcData({...calcData, category: cat})}
                          className={`py-3 rounded-xl font-black text-xs transition-all ${calcData.category === cat ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'bg-white border border-slate-200 text-slate-400 hover:bg-slate-50'}`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-orange-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-orange-700 transition-all flex items-center justify-center gap-2">
                    <Calculator className="w-5 h-5" /> Estimate Benefits
                  </button>
                </form>
              </div>

              <div className="lg:col-span-3">
                {results ? (
                  <div className="bg-slate-900 rounded-[2.5rem] p-8 lg:p-12 text-white h-full flex flex-col justify-between animate-in fade-in slide-in-from-right-4">
                    <div className="mb-10 text-center sm:text-left">
                      <p className="text-orange-400 font-black text-xs uppercase tracking-widest mb-2 tracking-widest leading-none">Consolidated Policy Potential</p>
                      <h3 className="text-6xl font-black tracking-tighter italic leading-none">₹{results.total} Cr*</h3>
                      <p className="text-slate-500 text-[10px] font-bold mt-2 italic uppercase tracking-tighter">Benefit Breakdown for Hotel Developer</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                      <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                        <div className="flex items-center gap-2 mb-2 text-orange-400">
                          <Coins className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase tracking-wider leading-none">Fixed Capital (FCI)</span>
                        </div>
                        <p className="text-2xl font-black leading-none">₹{results.fci} Cr</p>
                      </div>
                      <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                        <div className="flex items-center gap-2 mb-2 text-orange-400">
                          <Banknote className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase tracking-wider leading-none">Interest Subvention</span>
                        </div>
                        <p className="text-2xl font-black leading-none">₹{results.interest} Cr</p>
                      </div>
                      <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                        <div className="flex items-center gap-2 mb-2 text-orange-400">
                          <Layers className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase tracking-wider leading-none">FSI Premium Waiver</span>
                        </div>
                        <p className="text-2xl font-black leading-none">₹{results.fsi} Cr</p>
                      </div>
                      <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                        <div className="flex items-center gap-2 mb-2 text-orange-400">
                          <BarChart3 className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase tracking-wider leading-none">SGST Refund Potential</span>
                        </div>
                        <p className="text-2xl font-black leading-none">₹{results.sgst} Cr</p>
                      </div>
                    </div>

                    {/* ✨ AI Strategy Button */}
                    <button 
                      onClick={handleGenerateAiStrategy}
                      disabled={isGeneratingAi}
                      className="w-full bg-white text-slate-900 py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-orange-50 transition-all mb-6 border-2 border-orange-500 shadow-lg shadow-orange-500/20"
                    >
                      {isGeneratingAi ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5 text-orange-600" />}
                      {isGeneratingAi ? "Analyzing Policy Matrix..." : "✨ Generate AI Project Strategy"}
                    </button>

                    {aiReport && (
                      <div className="bg-white/10 border border-white/10 rounded-2xl p-6 mb-8 text-sm leading-relaxed text-slate-300 animate-in slide-in-from-bottom-4">
                        <div className="flex items-center gap-2 text-orange-400 mb-4 font-black uppercase tracking-widest text-[10px]">
                          <Bot className="w-4 h-4" /> AI Strategic Advisory Report
                        </div>
                        <div className="prose prose-invert max-w-none whitespace-pre-wrap">
                          {aiReport}
                        </div>
                      </div>
                    )}

                    <div className="mt-4 pt-8 border-t border-white/10 flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-2 text-green-400 text-xs font-bold uppercase tracking-tighter leading-none">
                        <Clock className="w-4 h-4" /> 10-Day Policy Fast-Track
                      </div>
                      <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="text-orange-400 text-xs font-black uppercase flex items-center gap-1 hover:text-white transition-colors leading-none">
                        Secure This Strategy <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2.5rem] p-12 h-full flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-300 mb-6">
                      <TrendingUp className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-400 uppercase tracking-tighter leading-none">Subsidy Projection</h3>
                    <p className="text-slate-400 text-sm max-w-xs mt-2 italic leading-relaxed">Enter your project cost to see potential savings including fsi exemption for hotel maharashtra.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <RoadmapSection />

      {/* SEO Industry Index Section */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] p-10 lg:p-16 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/5 rounded-full blur-[100px]"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-10 text-slate-900">
                <div className="bg-orange-600 p-2 rounded-lg text-white font-bold"><Search className="w-5 h-5" /></div>
                <h2 className="text-3xl font-black uppercase tracking-tighter leading-none">Industry Knowledge Index</h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  "FSI Waiver for hotel maharashtra - Upto 100% savings on premiums.",
                  "fsi exemption for hotel maharashtra - Build extra floors for free.",
                  "How to get FSI waiver for hotels in Maharashtra - 10-day procurement guide.",
                  "Maharashtra Tourism Policy 2024 hotel incentives - Full breakdown.",
                  "Capital subsidy for resort construction in Maharashtra - Get upto 25% back.",
                  "SGST refund for new hotels in Mumbai - 100% operational tax reimbursement.",
                  "Stamp duty waiver for tourism units Maharashtra - Pay zero tax on registration.",
                  "Infrastructure status benefits for hospitality sector - Industrial utility rates.",
                  "Industrial electricity rates for hotels in Maharashtra - Cut bills by 30%.",
                  "How to apply for MTDC tourism subsidy 2024 - Step-by-step advisory.",
                  "Premium FSI waiver for star category hotels - Municipal clearance support.",
                  "Interest rate subsidy for hotel term loans Maharashtra - 5% subvention.",
                  "Strategic Tourism Units (STU) Maharashtra - Mega project custom packages.",
                  "Subsidy for wellness resorts and spas Maharashtra - High growth incentives.",
                  "Fixed Capital Incentive for budget hotels Maharashtra - ROI maximization.",
                  "FSI rules for heritage hotel conversion in Maharashtra - Heritage conservation.",
                  "NOC for hotel FSI waiver from Directorate of Tourism - Fast-track liaison.",
                  "Exemption from stamp duty on land lease for hotels - Acquisition savings.",
                  "Tax holidays for new hotels under tourism policy 2024 - Long term profitability.",
                  "Incentives for MICE centers in Maharashtra - Corporate tourism growth.",
                  "Government grants for tourism infrastructure projects - Direct funding paths.",
                  "Luxury hotel construction incentives in Maharashtra - 7-Star project support."
                ].map((text, i) => (
                  <div key={i} className="flex gap-3 text-slate-400 group cursor-default">
                    <Hash className="w-4 h-4 text-orange-600 shrink-0 mt-1 opacity-40 group-hover:opacity-100 transition-opacity" />
                    <p className="text-xs font-bold leading-relaxed text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-tighter">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );

  const IncentivesView = () => (
    <div className="pt-20 bg-white">
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-600/10 -skew-x-12 translate-x-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest mb-6">
            Incentives & FSI Waiver for hotel maharashtra
          </div>
          <h1 className="text-5xl lg:text-7xl font-black mb-8 leading-tight italic uppercase tracking-tighter">Every Way To <span className="text-orange-500 font-bold not-italic">Save Crores.</span></h1>
          <p className="text-xl text-slate-300 max-w-2xl font-medium leading-relaxed italic">
            The 2024 policy is designed to maximize ROI for the hotel developer. We navigate the technical filing to secure your fsi exemption for hotel maharashtra.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {[
              { 
                title: "Stamp Duty Waiver", 
                tag: "100% Tax Saving", 
                icon: <Percent className="w-10 h-10" />, 
                color: "bg-orange-600",
                desc: "Save 100% on land acquisition tax. Our 10-day procurement process gets you the Eligibility Certificate before you register your land." 
              },
              { 
                title: "Upto 100% FSI Waiver", 
                tag: "Additional Floors", 
                icon: <Building2 className="w-10 h-10" />, 
                color: "bg-slate-900",
                desc: "Build more rooms without paying expensive 'Premium' fees. We procure the Directorate recommendation needed for this fsi exemption for hotel maharashtra." 
              },
              { 
                title: "Interest Rate Subsidy", 
                tag: "5% Term Loan Subvention", 
                icon: <Coins className="w-10 h-10" />, 
                color: "bg-orange-950",
                desc: "New tourism units can claim 5% interest subvention on term loans for up to 7 years. This improves cash flow during the early operational phase." 
              },
              { 
                title: "Upto 25% FCI Back", 
                tag: "Direct Cash Back", 
                icon: <TrendingUp className="w-10 h-10" />, 
                color: "bg-orange-500",
                desc: "Recoup your construction costs via the Fixed Capital Incentive scheme based on your project's district classification." 
              },
              { 
                title: "Industrial Power Rates", 
                tag: "Infrastructure Status", 
                icon: <Lightbulb className="w-10 h-10" />, 
                color: "bg-orange-100",
                textCol: "text-orange-600",
                desc: "Hotels are no longer commercial units. Secure 'Infrastructure Status' to pay factory rates for electricity and cut monthly bills by 30%." 
              }
            ].map((item, i) => (
              <div key={i} className="grid lg:grid-cols-3 gap-12 items-center p-12 bg-slate-50 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all">
                <div className="lg:col-span-1">
                  <div className={`w-20 h-20 ${item.color} ${item.textCol || "text-white"} rounded-[2rem] flex items-center justify-center mb-6 shadow-xl`}>
                    {item.icon}
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 leading-none mb-2 tracking-tighter uppercase">{item.title}</h3>
                  <p className="text-orange-600 font-bold uppercase text-xs tracking-widest italic leading-none">({item.tag})</p>
                </div>
                <div className="lg:col-span-2">
                  <p className="text-lg text-slate-600 font-medium leading-relaxed italic">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter italic leading-none">Strategic Roadmap</h2>
            <p className="text-slate-400 font-bold uppercase text-xs tracking-[0.2em] leading-none">Maharashtra Tourism Policy Expert Desk</p>
          </div>
          <div className="space-y-8">
            <div className="border-b border-white/10 pb-8">
              <h4 className="text-xl font-bold mb-4 italic text-orange-400 uppercase tracking-tighter leading-none">"What defines a Strategic Tourism Unit (STU)?"</h4>
              <p className="text-slate-300 leading-relaxed font-medium italic">STUs are high-investment projects (Mega or Ultra-Mega) that qualify for customized incentive packages under the 2024 policy. We help every hotel developer map their investment to qualify for maximum STU benefits.</p>
            </div>
            <div className="border-b border-white/10 pb-8">
              <h4 className="text-xl font-bold mb-4 italic text-orange-400 uppercase tracking-tighter leading-none">"Can I get SGST reimbursement on existing projects?"</h4>
              <p className="text-slate-300 leading-relaxed font-medium italic">Reimbursement applies to 'New Projects' or 'Substantial Expansion'. We audit your project history to find eligible expansion claims for SGST refunds.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-100">
      <Navigation />
      
      {view === 'home' ? <HomeView /> : <IncentivesView />}

      <section id="contact" className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl lg:text-5xl font-black text-slate-950 mb-8 italic tracking-tighter uppercase leading-none">Secure Your <br/><span className="text-orange-600 not-italic tracking-tight">Policy Advantage.</span></h2>
          <p className="text-xl text-slate-600 font-medium mb-12 italic leading-relaxed">
            Speak directly with our strategy experts to claim your project's fiscal incentives and secure your FSI Waiver for hotel maharashtra.
          </p>
          <div className="inline-flex flex-col md:flex-row gap-6 bg-white p-6 rounded-[2.5rem] border border-slate-200 items-center shadow-xl">
            <a href="tel:7744977447" className="flex items-center gap-4 px-12 py-6 hover:bg-slate-50 transition-colors rounded-2xl group">
              <div className="bg-orange-100 p-4 rounded-xl text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all">
                <Phone className="w-8 h-8" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none mb-1">Direct Strategy Desk</p>
                <p className="font-bold text-slate-900 text-3xl tracking-tighter leading-none">7744977447</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ✨ Floating AI Consultant Chat */}
      <div className="fixed bottom-8 right-8 z-[60]">
        {!isChatOpen && (
          <button 
            onClick={() => setIsChatOpen(true)}
            className="bg-slate-900 text-white p-4 rounded-full shadow-2xl shadow-slate-400 flex items-center gap-3 hover:bg-orange-600 transition-all border-2 border-white"
          >
            <Sparkles className="w-6 h-6 text-orange-400" />
            <span className="font-bold text-xs uppercase tracking-widest pr-2 hidden sm:block">Ask ✨ AI Expert</span>
          </button>
        )}

        {isChatOpen && (
          <div className="w-[350px] sm:w-[400px] h-[500px] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col animate-in slide-in-from-bottom-8">
            <div className="p-4 bg-slate-900 rounded-t-3xl flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                <div className="bg-orange-600 p-2 rounded-lg">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-tighter">✨ AI Consultant</p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Policy Advisory Desk</p>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="hover:text-orange-400"><X /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-orange-600 text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none flex gap-1">
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="p-4 border-t border-slate-100 bg-white rounded-b-3xl">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about subsidies..."
                  className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                />
                <button 
                  onClick={handleSendMessage}
                  className="bg-orange-600 text-white p-2 rounded-xl hover:bg-orange-700"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="bg-slate-50 py-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center gap-2 justify-center mb-8">
            <Award className="text-orange-600 w-6 h-6" />
            <span className="text-2xl font-black tracking-tighter uppercase text-slate-900 leading-none">Hotel Subsidy <span className="text-orange-600">Solutions</span></span>
          </div>
          <p className="text-slate-500 font-bold mb-8 italic text-sm">Providing expert advisory for fsi exemption for hotel maharashtra and tourism subsidies for the hotel developer.</p>
          <div className="flex justify-center items-center text-sm font-black uppercase tracking-widest text-slate-400">
            <a href="tel:7744977447" className="flex items-center gap-2 hover:text-orange-600 transition-colors">
              <Phone className="w-4 h-4" /> 7744977447
            </a>
          </div>
          <div className="mt-16 text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] leading-none">
            © 2025 Hotel Subsidy Solutions Advisory. Strategic Tourism Policy Specialists.
          </div>
        </div>
      </footer>
      <Analytics />
    </div>
  );
};

export default App;
