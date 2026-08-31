"use client";
import React, { useState, useEffect } from 'react';

export default function PremiumNavPathPlatform() {
  const [currentView, setCurrentView] = useState('login');
  
  // Interactive States
  const [toast, setToast] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeVideo, setActiveVideo] = useState(1);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'
  const [showNotifications, setShowNotifications] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Dynamic User Profile State
  const [userProfile, setUserProfile] = useState({
    name: 'Student User',
    email: 'student@navpath.com',
    phone: '+91 98765 43210',
    location: 'Mumbai, India',
    targetExam: 'IMU CET 2027 Aspirant'
  });

  // Auth Form Input States
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  // Test & Timer States
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [answeredQs, setAnsweredQs] = useState<number[]>([]);
  const [markedQs, setMarkedQs] = useState<number[]>([]);
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes countdown

  // Additional Interactive States
  const [instructionsRead, setInstructionsRead] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  // Live Test Countdown Timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (currentView === 'test' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && currentView === 'test') {
      showToast("Time expired! Automatically submitting test...");
      setTimeout(() => setCurrentView('home'), 2000);
    }
    return () => clearInterval(timer);
  }, [currentView, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleLogout = () => {
    showToast('Logged out successfully.');
    setCurrentView('login');
  };

  const handleAuthSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (authMode === 'register') {
      setUserProfile((prev) => ({
        ...prev,
        name: authForm.name || 'New Student',
        email: authForm.email || 'student@navpath.com',
        phone: authForm.phone || '+91 98765 43210'
      }));
      showToast('Account registered successfully! Welcome.');
    } else {
      if (authForm.phone) {
        setUserProfile((prev) => ({ ...prev, phone: authForm.phone }));
      }
      showToast('Logged in successfully!');
    }
    setCurrentView('home');
  };

  const Toast = () => {
    if (!toast) return null;
    return (
      <div className="fixed bottom-6 right-6 bg-slate-800 text-white px-6 py-3 rounded-lg shadow-2xl z-50 animate-bounce flex items-center gap-3 border border-slate-700">
        <span className="text-[#D4AF37]">⚓</span>
        <span className="font-medium text-sm">{toast}</span>
      </div>
    );
  };

  const Sidebar = () => (
    <div 
      onMouseEnter={() => setIsSidebarOpen(true)}
      onMouseLeave={() => setIsSidebarOpen(false)}
      className={`fixed top-0 left-0 h-screen bg-[#0B1E36] text-slate-300 z-50 flex flex-col shadow-2xl transition-all duration-300 ease-out transform ${
        isSidebarOpen 
          ? 'w-64 translate-x-0 opacity-100 pointer-events-auto' 
          : 'w-64 -translate-x-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="p-6 border-b border-slate-700/50">
        <h2 
          className="text-2xl font-extrabold text-white flex items-center gap-2 cursor-pointer transition-transform duration-300 hover:scale-105" 
          onClick={() => setCurrentView('home')}
        >
          <span className="text-[#D4AF37] text-3xl">⚓</span> NavPath
        </h2>
        <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-semibold">Academy</p>
      </div>
      
      <div className="flex-1 py-6 space-y-2 px-4 overflow-y-auto">
        <button 
          onClick={() => setCurrentView('home')} 
          className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 font-medium flex items-center gap-3 transform hover:-translate-y-1 hover:shadow-xl ${
            currentView === 'home' 
              ? 'bg-[#D4AF37] text-[#0B1E36] font-bold shadow-lg shadow-yellow-500/20 scale-[1.02]' 
              : 'hover:bg-slate-800 hover:text-white hover:border-l-4 hover:border-[#D4AF37]'
          }`}
        >
          <span className="text-lg">🏠</span> Dashboard
        </button>
        <button 
          onClick={() => setCurrentView('courses')} 
          className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 font-medium flex items-center gap-3 transform hover:-translate-y-1 hover:shadow-xl ${
            (currentView === 'courses' || currentView === 'details') 
              ? 'bg-[#D4AF37] text-[#0B1E36] font-bold shadow-lg shadow-yellow-500/20 scale-[1.02]' 
              : 'hover:bg-slate-800 hover:text-white hover:border-l-4 hover:border-[#D4AF37]'
          }`}
        >
          <span className="text-lg">📚</span> Course Catalog
        </button>
        <button 
          onClick={() => setCurrentView('test-instructions')} 
          className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 font-medium flex items-center gap-3 transform hover:-translate-y-1 hover:shadow-xl ${
            (currentView === 'test-instructions' || currentView === 'test') 
              ? 'bg-[#D4AF37] text-[#0B1E36] font-bold shadow-lg shadow-yellow-500/20 scale-[1.02]' 
              : 'hover:bg-slate-800 hover:text-white hover:border-l-4 hover:border-[#D4AF37]'
          }`}
        >
          <span className="text-lg">⏱️</span> Mock Tests
        </button>
        <button 
          onClick={() => setCurrentView('support')} 
          className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 font-medium flex items-center gap-3 transform hover:-translate-y-1 hover:shadow-xl ${
            currentView === 'support' 
              ? 'bg-[#D4AF37] text-[#0B1E36] font-bold shadow-lg shadow-yellow-500/20 scale-[1.02]' 
              : 'hover:bg-slate-800 hover:text-white hover:border-l-4 hover:border-[#D4AF37]'
          }`}
        >
          <span className="text-lg">🎧</span> Support Center
        </button>
      </div>
      <div className="p-4 border-t border-slate-700/50 space-y-2">
        <div 
          className={`p-3 rounded-xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl border border-transparent hover:border-[#D4AF37]/40 ${
            currentView === 'profile' ? 'bg-slate-800 border-[#D4AF37]' : 'bg-slate-900/50 hover:bg-slate-800'
          }`} 
          onClick={() => setCurrentView('profile')}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 border-2 border-[#D4AF37] flex items-center justify-center text-white font-bold transition-transform duration-300 hover:scale-110">
              {userProfile.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-white truncate">{userProfile.name}</p>
              <p className="text-xs text-[#D4AF37]">View Profile</p>
            </div>
          </div>
        </div>
        <button 
          onClick={handleLogout} 
          className="w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200 flex items-center gap-2 transform hover:translate-x-1"
        >
          <span>🚪</span> Logout
        </button>
      </div>
    </div>
  );

  const TopNav = () => (
    <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-4">
        <button 
          onMouseEnter={() => setIsSidebarOpen(true)}
          className="p-2.5 rounded-xl text-[#0B1E36] hover:bg-slate-100 transition-all flex flex-col justify-center items-center gap-1 w-10 h-10 border border-slate-200 cursor-pointer shadow-sm hover:border-[#D4AF37]"
        >
          <span className="w-5 h-0.5 bg-[#0B1E36] rounded-full"></span>
          <span className="w-5 h-0.5 bg-[#0B1E36] rounded-full"></span>
          <span className="w-5 h-0.5 bg-[#0B1E36] rounded-full"></span>
        </button>
        <div className="flex items-center bg-slate-100 rounded-lg px-4 py-2 w-64 md:w-96 border border-slate-200 focus-within:border-[#0B1E36] transition-colors">
          <span className="text-slate-400 cursor-pointer" onClick={() => showToast('Searching...')}>🔍</span>
          <input type="text" placeholder="Search for DNS or IMU CET courses..." className="bg-transparent border-none outline-none text-sm text-slate-700 ml-3 w-full" onKeyDown={(e) => e.key === 'Enter' && showToast('Searching...')} />
        </div>
      </div>
      <div className="flex items-center gap-4 relative">
        <button onClick={() => setShowNotifications(!showNotifications)} className="text-slate-500 hover:text-[#0B1E36] transition-colors relative p-2">
          🔔 <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        {showNotifications && (
          <div className="absolute right-0 top-12 w-80 bg-white border border-slate-200 shadow-xl rounded-xl overflow-hidden z-50">
            <div className="bg-slate-50 p-4 border-b border-slate-100 flex justify-between items-center">
              <h4 className="font-bold text-slate-800">Notifications</h4>
              <span className="text-xs text-[#0B1E36] font-semibold cursor-pointer hover:underline" onClick={() => setShowNotifications(false)}>Mark all read</span>
            </div>
            <div className="max-h-64 overflow-y-auto">
              <div className="p-4 border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors" onClick={() => showToast('Navigating to test...')}>
                <p className="text-sm font-bold text-slate-800 mb-1">Mock Test Scheduled</p>
                <p className="text-xs text-slate-500">Physics Full Syllabus test is active.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const AnimatedBackground = () => (
    <>
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 10s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
      
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#F4F7FA]">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-300/30 rounded-full blur-[120px] animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-yellow-400/20 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[50%] h-[50%] bg-indigo-300/20 rounded-full blur-[120px] animate-blob animation-delay-4000"></div>
        <svg 
          className="absolute bottom-0 w-full h-[25vh] opacity-30" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1440 320" 
          preserveAspectRatio="none"
        >
          <path fill="#0B1E36">
            <animate 
              attributeName="d" 
              dur="12s" 
              repeatCount="indefinite" 
              values="
                M0,160L80,170.7C160,181,320,203,480,186.7C640,171,800,117,960,106.7C1120,96,1280,128,1360,144L1440,160L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z;
                M0,128L80,149.3C160,171,320,213,480,218.7C640,224,800,192,960,160C1120,128,1280,96,1360,80L1440,64L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z;
                M0,160L80,170.7C160,181,320,203,480,186.7C640,171,800,117,960,106.7C1120,96,1280,128,1360,144L1440,160L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z
              "
            />
          </path>
          <path fill="#D4AF37" fillOpacity="0.5">
            <animate 
              attributeName="d" 
              dur="18s" 
              repeatCount="indefinite" 
              values="
                M0,224L80,213.3C160,203,320,181,480,181.3C640,181,800,203,960,213.3C1120,224,1280,224,1360,224L1440,224L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z;
                M0,160L80,181.3C160,203,320,245,480,240C640,235,800,181,960,165.3C1120,149,1280,171,1360,181.3L1440,192L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z;
                M0,224L80,213.3C160,203,320,181,480,181.3C640,181,800,203,960,213.3C1120,224,1280,224,1360,224L1440,224L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z
              "
            />
          </path>
        </svg>
      </div>
    </>
  );

  const Layout = ({ children }: { children: React.ReactNode }) => (
    <div className="min-h-screen font-sans flex flex-col relative overflow-x-hidden bg-transparent">
      <AnimatedBackground />
      <Sidebar />
      <div 
        className={`flex-1 flex flex-col transition-all duration-300 ease-out relative z-10 ${
          isSidebarOpen ? 'pl-64' : 'pl-0'
        }`}
      >
        <TopNav />
        <main className="flex-1 p-8 relative backdrop-blur-[2px]">{children}</main>
      </div>
      <Toast />
    </div>
  );
// --- VIEW 1: LOGIN & REGISTRATION ---
  if (currentView === 'login') {
    return (
      <div className="min-h-screen flex font-sans relative overflow-hidden bg-transparent">
        <AnimatedBackground />
        
        {/* Left Side: Brand Story */}
        <div className="hidden lg:flex flex-col justify-between w-1/2 p-16 relative z-10">
          <div className="flex items-center gap-3">
            <span className="text-5xl text-[#0B1E36]">⚓</span>
            <div>
              <h1 className="text-3xl font-black text-[#0B1E36] tracking-tight">NAVPATH <span className="text-[#D4AF37]">ACADEMY</span></h1>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-600">Your True Compass to the Merchant Navy</p>
            </div>
          </div>
          <div className="mb-20">
            <h2 className="text-5xl font-extrabold text-[#0B1E36] leading-tight mb-6">
              Chart Your Course <br/>to the Merchant Navy.
            </h2>
            <p className="text-lg text-slate-700 max-w-md font-medium">
              Join thousands of aspirants preparing for IMU CET and DNS Sponsorships with industry-leading captains.
            </p>
          </div>
        </div>

        {/* Right Side: Glassmorphism Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative z-10">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              if (authMode === 'login') {
                // Enforce demo credentials
                if ((authForm.phone === 'demo@navpath.com' || authForm.phone === 'demo') && authForm.password === 'demo') {
                  setCurrentView('dashboard'); // Redirect to dashboard on success
                } else {
                  alert("Invalid credentials. Please use Email: demo@navpath.com and Password: demo");
                }
              } else {
                // Allow registration to pass through to dashboard for the prototype
                setCurrentView('dashboard');
              }
            }} 
            className="w-full max-w-md bg-white/70 backdrop-blur-xl p-10 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white/50"
          >
            <div className="mb-8">
              <h3 className="text-2xl font-extrabold text-slate-900">{authMode === 'login' ? 'Welcome Back' : 'Start Your Journey'}</h3>
              <p className="text-sm text-slate-500 mt-2">Enter your details to access your dashboard.</p>
            </div>
            
            <div className="space-y-5">
              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    value={authForm.name}
                    onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                    className="w-full bg-white/50 border border-slate-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-[#0B1E36] focus:bg-white transition-all" 
                    required={authMode === 'register'}
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email or Mobile Number</label>
                <input 
                  type="text" 
                  placeholder="demo@navpath.com" 
                  value={authForm.phone}
                  onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                  className="w-full bg-white/50 border border-slate-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-[#0B1E36] focus:bg-white transition-all" 
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  className="w-full bg-white/50 border border-slate-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-[#0B1E36] focus:bg-white transition-all" 
                  required
                />
              </div>
              
              <button 
                type="submit"
                className="w-full bg-[#0B1E36] text-white py-3.5 rounded-xl font-bold hover:bg-[#152e4d] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                {authMode === 'login' ? 'Verify & Login' : 'Create Account'}
              </button>
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-xs text-slate-500">
                {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
                <button 
                  type="button"
                  onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} 
                  className="font-bold text-[#0B1E36] hover:text-[#D4AF37] transition-colors"
                >
                  {authMode === 'login' ? 'Register here' : 'Login here'}
                </button>
              </p>
            </div>
          </form>
        </div>
        <Toast />
      </div>
    );
  }
  // --- VIEW 2: DASHBOARD ---
  if (currentView === 'dashboard') {
    return (
      <Layout>
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900">Welcome back, {userProfile.name}.</h1>
              <p className="text-slate-500 mt-1">You have 2 pending assignments and 1 upcoming mock test.</p>
            </div>
            {/* Added a temporary logout button so you can go back to login */}
            <button 
              onClick={() => setCurrentView('login')}
              className="px-4 py-2 bg-red-100 text-red-600 rounded-lg text-sm font-bold hover:bg-red-200 transition-colors"
            >
              Logout
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col group">
              <div className="h-48 relative overflow-hidden bg-slate-900">
                <img src="https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=800&q=80" alt="Learning" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-6 left-6">
                  <span className="bg-[#D4AF37] text-[#0B1E36] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">Continue Learning</span>
                  <h2 className="text-2xl font-bold text-white shadow-sm">IMU CET 2027 Foundation</h2>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-lg text-slate-800">Module 4: Fluid Mechanics</h3>
                  <p className="text-slate-500 text-sm mt-1">Last watched: Bernoulli's Principle (12:45)</p>
                </div>
                <div className="mt-6">
                  <div className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                    <span>Course Progress</span>
                    <span className="text-[#0B1E36]">42%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3 mb-6">
                    <div className="bg-gradient-to-r from-[#0B1E36] to-[#1a3a63] h-3 rounded-full" style={{ width: '42%' }}></div>
                  </div>
                  <button onClick={() => setCurrentView('video')} className="bg-[#0B1E36] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#152e4d] transition-colors flex items-center gap-2">
                    <span>▶️</span> Resume Lesson
                  </button>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-[#0B1E36] to-[#152e4d] rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
                <div className="absolute top-[-20px] right-[-20px] text-8xl opacity-10">⚓</div>
                <h3 className="text-lg font-bold text-[#D4AF37] mb-2">Next Mock Test</h3>
                <p className="text-2xl font-extrabold mb-1">Physics Full Syllabus</p>
                <p className="text-slate-300 text-sm mb-6">Scheduled for 31 Aug 2026</p>
                <button onClick={() => setCurrentView('test-instructions')} className="w-full py-3 bg-white text-[#0B1E36] rounded-xl font-bold hover:bg-slate-100 transition-colors shadow-lg">
                  Start Test Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }
  // --- VIEW 3: PROFILE (DYNAMIC & EDITABLE) ---
  if (currentView === 'profile') {
    return (
      <Layout>
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
            <div className="h-32 bg-gradient-to-r from-[#0B1E36] to-[#1a3a63]"></div>
            <div className="px-8 pb-8 relative">
              <div className="w-24 h-24 rounded-full bg-white border-4 border-white shadow-lg absolute -top-12 flex items-center justify-center bg-slate-100 text-4xl font-bold text-[#0B1E36]">
                {userProfile.name.charAt(0)}
              </div>
              <div className="pt-16 flex justify-between items-start">
                <div>
                  <h1 className="text-2xl font-extrabold text-slate-900">{userProfile.name}</h1>
                  <p className="text-slate-500 font-medium">{userProfile.targetExam}</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setIsEditingProfile(!isEditingProfile)} className="px-4 py-2 bg-[#0B1E36] text-white font-bold rounded-lg hover:bg-[#152e4d] transition-colors shadow-sm">
                    {isEditingProfile ? 'Close Form' : 'Edit Profile'}
                  </button>
                  <button onClick={handleLogout} className="px-4 py-2 bg-red-50 text-red-600 font-bold rounded-lg border border-red-200 hover:bg-red-100 transition-colors">
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
          {isEditingProfile && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">
              <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">Edit Profile Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
                  <input type="text" value={userProfile.name} onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:border-[#0B1E36]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Email Address</label>
                  <input type="email" value={userProfile.email} onChange={(e) => setUserProfile({ ...userProfile, email: e.target.value })} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:border-[#0B1E36]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Phone Number</label>
                  <input type="text" value={userProfile.phone} onChange={(e) => setUserProfile({ ...userProfile, phone: e.target.value })} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:border-[#0B1E36]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Location</label>
                  <input type="text" value={userProfile.location} onChange={(e) => setUserProfile({ ...userProfile, location: e.target.value })} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:border-[#0B1E36]" />
                </div>
              </div>
              <button onClick={() => { setIsEditingProfile(false); showToast('Profile details updated!'); }} className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 transition-colors text-sm">
                Save Changes
              </button>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1 space-y-8">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Email</p>
                    <p className="text-slate-700 font-medium">{userProfile.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Phone</p>
                    <p className="text-slate-700 font-medium">{userProfile.phone}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Location</p>
                    <p className="text-slate-700 font-medium">{userProfile.location}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-2 space-y-8">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-3 mb-6">Academic Performance</h3>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <p className="text-xs text-slate-500 font-bold uppercase mb-1">Avg. Mock Score</p>
                    <p className="text-3xl font-extrabold text-[#0B1E36]">78<span className="text-lg text-slate-400">/100</span></p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <p className="text-xs text-slate-500 font-bold uppercase mb-1">Courses Completed</p>
                    <p className="text-3xl font-extrabold text-[#0B1E36]">2<span className="text-lg text-slate-400">/5</span></p>
                  </div>
                </div>
                
                <h4 className="font-bold text-slate-800 mb-3 text-sm">Recent Test History</h4>
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-600 font-bold">
                      <tr>
                        <th className="p-3">Test Name</th>
                        <th className="p-3">Date</th>
                        <th className="p-3">Score</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      <tr>
                        <td className="p-3 font-medium text-slate-800">Mock Test 1: Mathematics</td>
                        <td className="p-3 text-slate-500">12 Aug 2026</td>
                        <td className="p-3 font-bold text-[#0B1E36]">45/50</td>
                        <td className="p-3"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">Pass</span></td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium text-slate-800">Sectional: Chemistry</td>
                        <td className="p-3 text-slate-500">05 Aug 2026</td>
                        <td className="p-3 font-bold text-[#0B1E36]">32/50</td>
                        <td className="p-3"><span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-bold">Average</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // --- VIEW 4: COURSE CATALOG ---
  if (currentView === 'courses') {
    const courseList = [
      {
        id: 'imu-cet-mastery',
        title: 'IMU CET Rank Booster 2026',
        category: 'IMU CET',
        badge: 'Bestseller',
        students: '3,420 Aspirants',
        rating: '4.9 ★',
        price: '₹4,999',
        description: 'Comprehensive preparation covering Mathematics, Physics, Chemistry, English, and General Aptitude with live mock test series.'
      },
      {
        id: 'dns-sponsorship',
        title: 'DNS Sponsorship Crack Batch',
        category: 'DNS Sponsorship',
        badge: 'High Success Rate',
        students: '2,150 Aspirants',
        rating: '4.8 ★',
        price: '₹6,499',
        description: 'Targeted coaching for Anglo-Eastern, Synergy, Great Eastern, Fleet Management, and Executive Ship Management sponsorship tests.'
      },
      {
        id: 'deck-interview-prep',
        title: 'Sponsorship Interview Mastery',
        category: 'Interview Prep',
        badge: 'Captain Led',
        students: '1,890 Aspirants',
        rating: '5.0 ★',
        price: '₹2,999',
        description: '1-on-1 mock interviews, personality development, technical deck questions, and real interview scenario breakdown with senior Captains.'
      }
    ];
    return (
      <Layout>
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Course Catalog</h1>
              <p className="text-slate-500 text-sm mt-1">Select a program to accelerate your Merchant Navy journey.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['All Courses', 'IMU CET', 'DNS Sponsorship', 'Interview Prep'].map((cat, i) => (
                <button 
                  key={cat} 
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${
                    i === 0 ? 'bg-[#0B1E36] text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courseList.map((course) => (
              <div key={course.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 bg-yellow-100 text-[#0B1E36] font-bold text-xs rounded-full border border-yellow-300">{course.badge}</span>
                    <span className="text-sm font-bold text-amber-500 bg-amber-50 px-2.5 py-0.5 rounded-lg">{course.rating}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#0B1E36] transition-colors mb-2">{course.title}</h3>
                  <p className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-3">{course.category}</p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">{course.description}</p>
                </div>
                
                <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-500 font-medium">{course.students}</p>
                    <p className="text-xl font-black text-slate-900">{course.price}</p>
                  </div>
                  <button onClick={() => setCurrentView('details')} className="bg-[#0B1E36] hover:bg-[#152e4d] text-white px-5 py-2.5 rounded-xl font-bold text-xs transition-all shadow-md hover:shadow-lg">
                    View Program →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Layout>
    );
  }

  // --- VIEW 5: COURSE DETAILS ---
  if (currentView === 'details') {
    return (
      <Layout>
        <div className="max-w-6xl mx-auto">
          <button onClick={() => setCurrentView('courses')} className="text-slate-500 font-medium mb-6 flex items-center gap-2 hover:text-[#0B1E36]">
            <span>←</span> Back to Catalog
          </button>
          
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="h-64 relative bg-[#0B1E36]">
              <img src="https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover opacity-40 mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E36] to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white max-w-2xl">
                <span className="bg-[#D4AF37] text-[#0B1E36] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">IMU CET Foundation</span>
                <h1 className="text-4xl font-extrabold mb-2">IMU CET 2027 Complete Prep</h1>
                <p className="text-slate-300">Captain-led mentoring to guarantee your Merchant Navy admission.</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row">
              <div className="flex-1 p-8 border-r border-slate-200">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Course Overview</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">This comprehensive curriculum is designed for repeaters and +2 students aiming for top IMU campuses and premium DNS sponsorships. Includes complete syllabus coverage for Physics, Chemistry, Mathematics, English, and General Aptitude.</p>
                
                <h3 className="text-xl font-bold text-slate-900 mb-4">What's Included</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100"><span className="text-2xl">📹</span> <span className="font-medium text-slate-700">150+ Video Lessons</span></div>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100"><span className="text-2xl">📄</span> <span className="font-medium text-slate-700">Downloadable PDFs</span></div>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100"><span className="text-2xl">⏱️</span> <span className="font-medium text-slate-700">10 Full Mock Tests</span></div>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100"><span className="text-2xl">⚓</span> <span className="font-medium text-slate-700">Captain Mentorship</span></div>
                </div>
              </div>
              
              <div className="w-full md:w-96 p-8 bg-slate-50 flex flex-col justify-center items-center text-center">
                <p className="text-slate-500 font-medium mb-1">One-time payment</p>
                <div className="text-5xl font-extrabold text-[#0B1E36] mb-6">₹4,999</div>
                <button onClick={() => {
                  showToast('Initiating Razorpay Checkout...');
                  setTimeout(() => setCurrentView('home'), 1500);
                }} className="w-full bg-[#0B1E36] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#152e4d] shadow-lg hover:shadow-xl transition-all">
                  Enroll Now
                </button>
                <p className="text-xs text-slate-400 mt-4 flex items-center gap-1 justify-center cursor-pointer hover:text-slate-600">
                  <span>🔒</span> Secure Razorpay Checkout
                </p>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // --- VIEW 6: INTERACTIVE VIDEO LEARNING WITH PDF STUDY MATERIALS ---
  if (currentView === 'video') {
    const videos = [
      { id: 1, title: "1. Bernoulli's Principle", time: "12:45" },
      { id: 2, title: "2. Viscosity & Drag", time: "18:20" },
      { id: 3, title: "3. Buoyancy Basics", time: "15:10" }
    ];
    const studyMaterials = [
      { id: 1, name: "Fluid Mechanics Formula Sheet.pdf", size: "2.4 MB" },
      { id: 2, name: "Module 4 Lecture Notes & Diagrams.pdf", size: "5.1 MB" },
      { id: 3, name: "IMU CET Previous Years Questions (Fluid Dynamics).pdf", size: "3.8 MB" }
    ];
    return (
      <div className="min-h-screen bg-[#0f172a] text-slate-300 font-sans flex flex-col relative">
        <div className="bg-[#020617] border-b border-slate-800 py-4 px-6 flex justify-between items-center z-50">
          <button onClick={() => setCurrentView('home')} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
            <span>←</span> Dashboard
          </button>
          <div className="font-bold text-white tracking-wide">Module 4: Fluid Mechanics</div>
          <button onClick={() => setCurrentView('test-instructions')} className="bg-[#D4AF37] text-[#0B1E36] px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-yellow-500 transition-colors">
            Take Module Test
          </button>
        </div>
        
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          <div className="flex-1 p-6 flex flex-col overflow-y-auto">
            <div className="w-full max-w-5xl mx-auto space-y-8">
              {/* VIDEO PLAYER */}
              <div className="aspect-video bg-black rounded-2xl border border-slate-800 flex items-center justify-center relative shadow-2xl overflow-hidden group cursor-pointer" onClick={() => showToast(activeVideo === 1 ? 'Video playing...' : 'Unlocking video...')}>
                <img src="https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=1200&q=80" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700" />
                <div className="w-20 h-20 bg-[#D4AF37] rounded-full flex items-center justify-center z-10 group-hover:scale-110 transition-transform shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                  <span className="text-4xl text-[#0B1E36] ml-2">▶</span>
                </div>
              </div>
              {/* VIDEO INFO */}
              <div className="border-b border-slate-800 pb-6 flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-extrabold text-white mb-2">{videos.find(v => v.id === activeVideo)?.title}</h2>
                  <p className="text-slate-400 text-lg">Understanding fluid dynamics for maritime engineering applications.</p>
                </div>
              </div>
              {/* PDF STUDY MATERIALS SECTION */}
              <div className="bg-[#1e293b] rounded-2xl p-6 border border-slate-800">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span>📄</span> Downloadable Study Materials
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {studyMaterials.map((pdf) => (
                    <div key={pdf.id} className="bg-[#0f172a] p-4 rounded-xl border border-slate-800 flex flex-col justify-between hover:border-[#D4AF37] transition-all group">
                      <div className="flex items-start gap-3 mb-3">
                        <span className="text-2xl text-red-400">📄</span>
                        <div>
                          <p className="text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug">{pdf.name}</p>
                          <p className="text-xs text-slate-500 mt-1">{pdf.size}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => showToast(`Downloading ${pdf.name}...`)} 
                        className="w-full mt-2 py-2 bg-slate-800 hover:bg-[#D4AF37] hover:text-[#0B1E36] text-slate-300 font-bold rounded-lg text-xs transition-all flex items-center justify-center gap-2"
                      >
                        <span>⬇️</span> Download PDF
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* PLAYLIST SIDEBAR */}
          <div className="w-full lg:w-96 bg-[#1e293b] border-l border-slate-800 flex flex-col h-[calc(100vh-73px)]">
            <div className="p-4 border-b border-slate-800 font-bold text-white">Course Syllabus</div>
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {videos.map((vid) => (
                <div key={vid.id} onClick={() => { setActiveVideo(vid.id); showToast(`Loading ${vid.title}...`); }} className={`p-4 rounded-lg cursor-pointer transition-colors flex justify-between items-center ${activeVideo === vid.id ? 'bg-slate-800 border-l-4 border-[#D4AF37]' : 'bg-transparent hover:bg-slate-800/50 opacity-70'}`}>
                  <div>
                    <p className="text-sm font-medium text-white mb-1">{vid.title}</p>
                    <p className="text-xs text-slate-400 flex items-center gap-1">{activeVideo === vid.id ? <span>▶️ Playing • {vid.time}</span> : <span>🔒 {vid.time}</span>}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Toast />
      </div>
    );
  }

  // --- VIEW 7: SUPPORT CENTER ---
  if (currentView === 'support') {
    return (
      <Layout>
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <h1 className="text-4xl font-extrabold text-slate-900">Support Center</h1>
            <p className="text-slate-500 max-w-xl mx-auto">We are dedicated to assisting your preparation path. Get immediate support from our maritime counselors.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center hover:shadow-lg transition-all flex flex-col items-center">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-2xl mb-4">💬</div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">WhatsApp Instant Support</h3>
              <p className="text-xs text-slate-500 mb-6">Quick response for technical or course enrollment questions.</p>
              <button onClick={() => showToast('Connecting to WhatsApp support...')} className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-all shadow-md">
                Chat With Us →
              </button>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center hover:shadow-lg transition-all flex flex-col items-center">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-2xl mb-4">✉️</div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">Email Desk</h3>
              <p className="text-xs text-slate-500 mb-6">Detailed help regarding test series & student profiles.</p>
              <button onClick={() => showToast('Opening mail portal...')} className="w-full py-3 bg-[#0B1E36] hover:bg-[#152e4d] text-white font-bold rounded-xl text-xs transition-all shadow-md">
                Send an Email →
              </button>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center hover:shadow-lg transition-all flex flex-col items-center">
              <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 text-2xl mb-4">📞</div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">Academy Helpline</h3>
              <p className="text-xs text-slate-500 mb-6">Available Mon-Sat from 09:00 AM to 07:00 PM IST.</p>
              <button onClick={() => showToast('Helpline: +91 98765 43210')} className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-xs transition-all shadow-md">
                Call Helpline →
              </button>
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="font-bold text-slate-800 text-sm">How do I access my enrolled course videos?</p>
                <p className="text-xs text-slate-500 mt-1">Navigate to your Dashboard and click "Continue Learning" on any active module card.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="font-bold text-slate-800 text-sm">When will my IMU CET Mock Test results be released?</p>
                <p className="text-xs text-slate-500 mt-1">Mock test scores generate instantly upon submission inside your Profile section under Recent Test History.</p>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // --- VIEW 8: TEST INSTRUCTIONS ---
  if (currentView === 'test-instructions') {
    return (
      <div className="min-h-screen bg-slate-50 font-sans flex flex-col relative">
        <div className="bg-white border-b border-slate-200 py-4 px-8 flex justify-between items-center shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-[#D4AF37] text-3xl">⚓</span>
            <span className="font-extrabold text-slate-900 text-xl tracking-tight">NavPath Exam Gateway</span>
          </div>
          <button onClick={() => setCurrentView('home')} className="text-slate-500 font-medium hover:text-[#0B1E36]">
            Cancel & Return
          </button>
        </div>
        <div className="flex-1 max-w-4xl mx-auto w-full p-8 py-12">
          <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
            <div className="bg-[#0B1E36] p-8 text-white text-center">
              <h1 className="text-3xl font-extrabold mb-2">IMU CET Mock Test 2</h1>
              <p className="text-slate-300 text-lg">Physics Section - Full Syllabus</p>
            </div>
            <div className="p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">General Instructions</h3>
              <ul className="space-y-4 text-slate-600 mb-8 list-disc pl-5">
                <li>Each correct answer awards <span className="text-green-600 font-bold">+1 mark</span>. Each incorrect answer deducts <span className="text-red-600 font-bold">0.25 marks</span>.</li>
                <li>Do NOT refresh the page or press the browser's back button once the test has started.</li>
              </ul>
              <div className="border-t border-slate-200 pt-6 flex flex-col items-center">
                <label className="flex items-center gap-3 cursor-pointer mb-6 group">
                  <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-[#0B1E36] focus:ring-[#0B1E36] cursor-pointer" checked={instructionsRead} onChange={(e) => setInstructionsRead(e.target.checked)} />
                  <span className="text-slate-700 font-medium group-hover:text-slate-900">I have read and understood all the instructions above.</span>
                </label>
                
                <button 
                  disabled={!instructionsRead}
                  onClick={() => { setTimeLeft(3600); setCurrentView('test'); }} 
                  className={`px-10 py-4 rounded-xl font-extrabold text-lg transition-all shadow-lg w-full md:w-auto ${instructionsRead ? 'bg-[#D4AF37] text-[#0B1E36] hover:bg-yellow-400 hover:-translate-y-1' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                >
                  Start Examination
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- VIEW 9: INTERACTIVE MOCK TEST WITH LIVE COUNTDOWN ---
  if (currentView === 'test') {
    const handleNext = () => {
      if (currentQuestion < 15) {
        setCurrentQuestion(curr => curr + 1);
      } else {
        showToast("End of test reached.");
      }
    };
    const handlePrev = () => {
      if (currentQuestion > 1) setCurrentQuestion(curr => curr - 1);
    };
    const handleMark = () => {
      if (!markedQs.includes(currentQuestion)) {
        setMarkedQs([...markedQs, currentQuestion]);
        showToast(`Question ${currentQuestion} marked for review.`);
      } else {
        setMarkedQs(markedQs.filter(q => q !== currentQuestion));
      }
    };
    const handleOptionSelect = (optionIndex: number) => {
      setTestAnswers(prev => ({ ...prev, [currentQuestion]: optionIndex }));
      if (!answeredQs.includes(currentQuestion)) {
        setAnsweredQs([...answeredQs, currentQuestion]);
      }
    };
    const currentOptions = currentQuestion % 2 !== 0 
      ? ["Minimum", "Maximum", "Zero", "Infinite"] 
      : ["Weight of the object", "Weight of displaced fluid", "Volume of the object", "Density of the object"];
    const selectedOption = testAnswers[currentQuestion];

    return (
      <div className="min-h-screen bg-slate-50 font-sans flex flex-col relative">
        <div className="bg-white border-b border-slate-200 py-4 px-8 flex justify-between items-center shadow-sm sticky top-0 z-50">
          <div className="flex flex-col">
            <span className="font-bold text-slate-900 text-lg">IMU CET Mock Test 2</span>
            <span className="text-xs text-slate-500 font-medium">Physics Section</span>
          </div>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold border transition-colors ${timeLeft < 300 ? 'bg-red-100 text-red-600 border-red-200 animate-pulse' : 'bg-slate-100 text-[#0B1E36] border-slate-200'}`}>
            <span className="text-xl">⏱️</span> 
            <span className="font-mono text-lg">{formatTime(timeLeft)}</span>
          </div>
          <button onClick={() => { showToast('Test Submitted!'); setTimeout(() => setCurrentView('home'), 1500); }} className="bg-[#0B1E36] text-white px-6 py-2 rounded-lg font-bold shadow-md hover:bg-[#152e4d] transition-colors">
            Submit Test
          </button>
        </div>

        <div className="flex-1 flex max-w-7xl mx-auto w-full p-8 gap-8">
          <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-xl text-slate-800">Question {currentQuestion}</h3>
                <span className="text-sm font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-md">+1 Marks / -0.25 Marks</span>
              </div>
              <p className="text-slate-800 text-lg leading-relaxed mb-8 font-medium">
                {currentQuestion % 2 !== 0 
                  ? "An incompressible fluid flows through a horizontal pipe of varying cross-section. If the pressure is minimum, then the velocity of the fluid is:"
                  : "According to Archimedes' principle, the buoyant force on an object submerged in a fluid is equal to:"}
              </p>
              
              <div className="space-y-4">
                {currentOptions.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  return (
                    <label 
                      key={idx} 
                      className={`flex items-center p-4 rounded-xl cursor-pointer transition-all ${
                        isSelected 
                          ? 'border-2 border-[#0B1E36] bg-blue-50 shadow-sm relative overflow-hidden' 
                          : 'border border-slate-200 hover:bg-slate-50 group'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name={`answer-${currentQuestion}`} 
                        checked={isSelected}
                        onChange={() => handleOptionSelect(idx)}
                        className="hidden" 
                      />
                      
                      {isSelected && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#0B1E36]"></div>}
                      
                      <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-colors ${
                        isSelected ? 'border-[#0B1E36] bg-[#0B1E36]' : 'border-slate-300 group-hover:border-[#0B1E36]'
                      }`}>
                        {isSelected && <div className="w-2 h-2 bg-white rounded-full"></div>}
                      </div>
                      <span className="font-medium text-slate-700">{option}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-200 flex justify-between items-center rounded-b-2xl">
              <button 
                onClick={handlePrev} 
                disabled={currentQuestion === 1}
                className={`px-5 py-2.5 rounded-lg font-bold text-sm border transition-all ${currentQuestion === 1 ? 'border-slate-200 text-slate-300 cursor-not-allowed' : 'border-slate-300 text-slate-700 hover:bg-slate-100'}`}
              >
                ← Previous
              </button>
              
              <div className="flex gap-3">
                <button 
                  onClick={handleMark}
                  className={`px-5 py-2.5 rounded-lg font-bold text-sm border transition-all ${markedQs.includes(currentQuestion) ? 'bg-amber-100 border-amber-300 text-amber-800' : 'border-amber-300 text-amber-600 hover:bg-amber-50'}`}
                >
                  {markedQs.includes(currentQuestion) ? '★ Marked for Review' : '☆ Mark for Review'}
                </button>
                <button 
                  onClick={handleNext}
                  className="bg-[#0B1E36] text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-[#152e4d] transition-colors shadow-sm"
                >
                  Save & Next →
                </button>
              </div>
            </div>
          </div>

          {/* QUESTION PALETTE SIDEBAR */}
          <div className="w-72 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <h4 className="font-bold text-slate-900 mb-4 border-b border-slate-100 pb-3">Question Palette</h4>
              <div className="grid grid-cols-4 gap-2 mb-6">
                {Array.from({ length: 15 }, (_, i) => i + 1).map((num) => {
                  const isCurrent = currentQuestion === num;
                  const isAnswered = answeredQs.includes(num);
                  const isMarked = markedQs.includes(num);

                  let bgClass = "bg-slate-100 text-slate-600 hover:bg-slate-200";
                  if (isCurrent) bgClass = "bg-[#0B1E36] text-white ring-2 ring-[#D4AF37]";
                  else if (isMarked) bgClass = "bg-amber-500 text-white";
                  else if (isAnswered) bgClass = "bg-emerald-600 text-white";

                  return (
                    <button
                      key={num}
                      onClick={() => setCurrentQuestion(num)}
                      className={`w-11 h-11 rounded-lg font-bold text-sm transition-all flex items-center justify-center ${bgClass}`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-600">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-600"></span> Answered ({answeredQs.length})
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-500"></span> Marked ({markedQs.length})
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-200"></span> Unvisited ({15 - answeredQs.length})
              </div>
            </div>
          </div>
        </div>
        <Toast />
      </div>
    );
  }

  return null;
}