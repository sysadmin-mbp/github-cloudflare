import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Laptop, Globe, CheckCircle2, Loader2, Zap, GitCommit, Terminal, ArrowRight } from 'lucide-react';

const steps = [
  { id: 0, title: 'Idle', description: 'Waiting for changes...' },
  { id: 1, title: 'Push Code', description: 'Developer pushes code to GitHub repository.' },
  { id: 2, title: 'Webhook Triggered', description: 'GitHub sends a webhook to Cloudflare Pages.' },
  { id: 3, title: 'Build Process', description: 'Cloudflare pulls the code and runs the build command.' },
  { id: 4, title: 'Deploy to Edge', description: 'Built assets are distributed across Cloudflare\'s global network.' },
  { id: 5, title: 'Live', description: 'Your site is live and fast everywhere!' },
];

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isDeploying, setIsDeploying] = useState(false);

  const startDeployment = () => {
    if (isDeploying) return;
    setIsDeploying(true);
    setCurrentStep(1);
  };

  useEffect(() => {
    if (isDeploying && currentStep > 0 && currentStep < 5) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 3000); // 3s per step for better readability
      return () => clearTimeout(timer);
    } else if (currentStep === 5) {
      setIsDeploying(false);
    }
  }, [currentStep, isDeploying]);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans p-4 md:p-8 lg:p-12 flex flex-col items-center selection:bg-orange-500/30">
      <div className="max-w-6xl w-full space-y-12">
        {/* Header */}
        <header className="text-center space-y-4 pt-8">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 text-sm font-medium border border-orange-500/20 mb-4"
          >
            <Zap className="w-4 h-4" />
            Interactive Demo
          </motion.div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-yellow-500">
            GitHub → Cloudflare Pages
          </h1>
          <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto">
            Visualize the automated deployment pipeline from your local machine to the global edge network.
          </p>
        </header>

        {/* Pipeline Visualization */}
        <div className="relative bg-neutral-900/40 border border-neutral-800/80 rounded-3xl p-8 md:p-16 overflow-hidden shadow-2xl">
          {/* Background grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f1a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f1a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-2">
            
            {/* Node 1: Developer */}
            <Node 
              icon={<Laptop className="w-8 h-8" />}
              title="Local Machine"
              isActive={currentStep === 1}
              isCompleted={currentStep > 1}
              color="text-blue-400"
              bgColor="bg-blue-400/10"
              borderColor="border-blue-400/30"
              activeShadow="rgba(96, 165, 250, 0.2)"
            />

            <Connector 
              isActive={currentStep === 1} 
              isCompleted={currentStep > 1} 
              activeColor="bg-blue-400" 
            />

            {/* Node 2: GitHub */}
            <Node 
              icon={<Github className="w-8 h-8" />}
              title="GitHub Repo"
              isActive={currentStep === 2}
              isCompleted={currentStep > 2}
              color="text-white"
              bgColor="bg-white/10"
              borderColor="border-white/30"
              activeShadow="rgba(255, 255, 255, 0.2)"
            />

            <Connector 
              isActive={currentStep === 2} 
              isCompleted={currentStep > 2} 
              activeColor="bg-white" 
            />

            {/* Node 3: Cloudflare Build */}
            <Node 
              icon={<Terminal className="w-8 h-8" />}
              title="CF Build System"
              isActive={currentStep === 3}
              isCompleted={currentStep > 3}
              color="text-orange-400"
              bgColor="bg-orange-400/10"
              borderColor="border-orange-400/30"
              activeShadow="rgba(249, 115, 22, 0.2)"
              isBuilding={currentStep === 3}
            />

            <Connector 
              isActive={currentStep === 4} 
              isCompleted={currentStep > 4} 
              activeColor="bg-orange-500" 
            />

            {/* Node 4: Edge Network */}
            <Node 
              icon={<Globe className="w-8 h-8" />}
              title="Global Edge"
              isActive={currentStep === 5}
              isCompleted={currentStep === 5}
              color="text-orange-500"
              bgColor="bg-orange-500/10"
              borderColor="border-orange-500/30"
              activeShadow="rgba(249, 115, 22, 0.4)"
              pulse={currentStep === 5}
            />

          </div>
        </div>

        {/* Controls & Status */}
        <div className="grid md:grid-cols-5 gap-8 items-start">
          {/* Action Panel */}
          <div className="md:col-span-2 bg-neutral-900/60 border border-neutral-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-8 min-h-[360px] relative overflow-hidden">
            {/* Subtle background glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 to-transparent pointer-events-none" />
            
            <div className="space-y-3 relative z-10">
              <h3 className="text-2xl font-bold">Ready to Deploy?</h3>
              <p className="text-neutral-400 text-sm">Simulate a git push to trigger the automated pipeline.</p>
            </div>
            
            <div className="relative z-10 w-full flex justify-center">
              {currentStep === 0 || currentStep === 5 ? (
                <button
                  onClick={startDeployment}
                  className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 font-semibold text-white transition-all duration-200 bg-orange-500 border border-transparent rounded-full hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 focus:ring-offset-neutral-900 w-full max-w-xs shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)]"
                >
                  <GitCommit className="w-5 h-5" />
                  {currentStep === 5 ? 'Deploy Again' : 'git push origin main'}
                  <div className="absolute inset-0 rounded-full ring-2 ring-orange-500 ring-offset-2 ring-offset-neutral-900 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ) : (
                <div className="flex flex-col items-center gap-6 w-full">
                  <div className="relative w-20 h-20">
                    <svg className="animate-spin w-full h-full text-orange-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"></circle>
                      <path className="opacity-80" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-orange-400">
                      {currentStep}/5
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-orange-400 font-medium animate-pulse text-lg">Deployment in progress</p>
                    <p className="text-neutral-500 text-sm">Please wait while we process your changes...</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Status Panel */}
          <div className="md:col-span-3 bg-neutral-900/60 border border-neutral-800 rounded-2xl p-8 space-y-6 min-h-[360px]">
            <h3 className="text-xl font-semibold flex items-center gap-2 border-b border-neutral-800 pb-4">
              <Terminal className="w-5 h-5 text-neutral-400" />
              Deployment Logs
            </h3>
            
            <div className="space-y-1">
              {steps.slice(1).map((step) => (
                <div 
                  key={step.id}
                  className={`flex items-start gap-4 p-4 rounded-xl transition-all duration-300 ${
                    currentStep === step.id ? 'bg-neutral-800/80 border border-neutral-700 shadow-lg scale-[1.02]' : 
                    currentStep > step.id ? 'opacity-70' : 'opacity-30'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {currentStep > step.id ? (
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                    ) : currentStep === step.id ? (
                      <Loader2 className="w-6 h-6 text-orange-400 animate-spin" />
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-neutral-700" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-semibold text-base ${currentStep === step.id ? 'text-white' : 'text-neutral-300'}`}>
                      {step.title}
                    </h4>
                    <p className="text-sm text-neutral-400 mt-1 leading-relaxed">{step.description}</p>
                    
                    {/* Simulated terminal output for build step */}
                    {step.id === 3 && currentStep >= 3 && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="mt-3 bg-black/50 rounded-lg p-3 font-mono text-xs text-neutral-400 space-y-1 overflow-hidden"
                      >
                        <p className="text-green-400">$ npm install</p>
                        <p>added 142 packages in 1.2s</p>
                        <p className="text-green-400">$ npm run build</p>
                        <p>vite v6.2.0 building for production...</p>
                        <p>✓ 34 modules transformed.</p>
                        {currentStep > 3 && <p className="text-blue-400">dist/index.html  0.45 kB</p>}
                        {currentStep > 3 && <p className="text-blue-400">dist/assets/index.js  142.3 kB</p>}
                      </motion.div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Node({ icon, title, isActive, isCompleted, color, bgColor, borderColor, activeShadow, isBuilding = false, pulse = false }) {
  return (
    <div className="flex flex-col items-center gap-4 relative z-10 w-32">
      <motion.div 
        initial={false}
        animate={{
          scale: isActive ? 1.15 : 1,
          boxShadow: isActive || pulse ? `0 0 30px ${activeShadow}` : 'none',
        }}
        className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 relative ${
          isActive || isCompleted ? `${bgColor} ${borderColor} ${color}` : 'bg-neutral-800/50 border-neutral-700 text-neutral-500'
        }`}
      >
        {/* Building animation (spinning cog-like effect) */}
        {isBuilding && isActive && (
          <motion.div 
            className="absolute inset-0 border-2 border-orange-400/30 rounded-2xl border-t-orange-400"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        )}
        
        {/* Icon */}
        <div className={pulse ? 'animate-bounce' : ''}>
          {icon}
        </div>
        
        {/* Active Ring */}
        {isActive && !isBuilding && (
          <motion.div 
            className={`absolute inset-0 rounded-2xl border-2 ${borderColor}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 1, 0], scale: [1, 1.2, 1.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.div>
      <span className={`font-semibold text-sm text-center ${isActive || isCompleted ? 'text-neutral-200' : 'text-neutral-500'}`}>
        {title}
      </span>
    </div>
  );
}

function Connector({ isActive, isCompleted, activeColor }) {
  return (
    <div className="hidden md:flex flex-1 h-1.5 bg-neutral-800/50 relative rounded-full overflow-hidden mx-2 items-center">
      <motion.div 
        className={`absolute top-0 bottom-0 left-0 ${activeColor}`}
        initial={{ width: '0%' }}
        animate={{ width: isCompleted ? '100%' : '0%' }}
        transition={{ duration: 0.5 }}
      />
      {isActive && !isCompleted && (
        <motion.div
          className={`absolute h-full w-1/3 rounded-full ${activeColor} shadow-[0_0_15px_currentColor]`}
          initial={{ left: '-30%' }}
          animate={{ left: '100%' }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      )}
    </div>
  );
}
