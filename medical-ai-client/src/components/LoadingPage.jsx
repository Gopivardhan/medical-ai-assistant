import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStethoscope, FaTerminal, FaServer, FaDatabase, FaShieldAlt } from 'react-icons/fa';

const LoadingPage = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Initializing...');
  const [loadingTime, setLoadingTime] = useState(0);
  const [speed, setSpeed] = useState('unknown');

  useEffect(() => {
    let intervalId;
    let timeoutId;
    
    // Detect internet speed
    const detectSpeed = async () => {
      const startTime = performance.now();
      try {
        // Try to fetch a small resource to measure speed
        await fetch('https://www.google.com/favicon.ico?' + new Date().getTime(), {
          mode: 'no-cors',
          cache: 'no-cache'
        });
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        if (duration < 200) {
          setSpeed('fast');
          return 2000; // 2 seconds for fast
        } else if (duration < 800) {
          setSpeed('medium');
          return 3000; // 3 seconds for medium
        } else {
          setSpeed('slow');
          return 4500; // 4.5 seconds for slow
        }
      } catch {
        setSpeed('unknown');
        return 3000; // Default 3 seconds
      }
    };

    const startLoading = async () => {
      const minTime = await detectSpeed();
      
      const statusMessages = [
        { text: 'Initializing Medical AI System...', progress: 10 },
        { text: 'Loading Neural Networks...', progress: 25 },
        { text: 'Connecting to Medical Database...', progress: 40 },
        { text: 'Validating Security Protocols...', progress: 55 },
        { text: 'Processing Medical Knowledge Base...', progress: 70 },
        { text: 'Optimizing Response Algorithms...', progress: 85 },
        { text: 'System Ready', progress: 100 },
      ];

      let currentIndex = 0;
      let lastProgress = 0;
      const startTime = Date.now();

      intervalId = setInterval(() => {
        const elapsed = Date.now() - startTime;
        setLoadingTime(elapsed);

        // Calculate progress based on elapsed time vs minTime
        const timeProgress = Math.min((elapsed / minTime) * 100, 100);
        
        // Update status message
        const statusIndex = Math.min(
          Math.floor((timeProgress / 100) * statusMessages.length),
          statusMessages.length - 1
        );
        
        if (statusIndex !== currentIndex && statusIndex < statusMessages.length) {
          currentIndex = statusIndex;
          setStatus(statusMessages[statusIndex].text);
          lastProgress = statusMessages[statusIndex].progress;
          setProgress(lastProgress);
        } else if (timeProgress >= 100) {
          setProgress(100);
          setStatus('System Ready');
          lastProgress = 100;
        } else {
          // Smooth progress between status messages
          const currentStatus = statusMessages[statusIndex];
          const nextStatus = statusMessages[Math.min(statusIndex + 1, statusMessages.length - 1)];
          const segmentProgress = (timeProgress % (100 / statusMessages.length)) / (100 / statusMessages.length);
          const calculatedProgress = currentStatus.progress + (nextStatus.progress - currentStatus.progress) * segmentProgress;
          setProgress(Math.min(calculatedProgress, 100));
          lastProgress = calculatedProgress;
        }
      }, 30);

      // Ensure minimum loading time
      timeoutId = setTimeout(() => {
        clearInterval(intervalId);
        setProgress(100);
        setStatus('System Ready');
        setTimeout(() => {
          onComplete();
        }, 500);
      }, minTime);
    };

    startLoading();

    // Cleanup
    return () => {
      if (intervalId) clearInterval(intervalId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [onComplete]);

  const loadingSteps = [
    { icon: FaStethoscope, label: 'Core System', color: 'emerald' },
    { icon: FaDatabase, label: 'Database', color: 'teal' },
    { icon: FaServer, label: 'Server', color: 'cyan' },
    { icon: FaShieldAlt, label: 'Security', color: 'green' },
    { icon: FaTerminal, label: 'Terminal', color: 'emerald' },
  ];

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 z-50 flex items-center justify-center overflow-hidden">
      {/* Animated grid background */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(16, 185, 129, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(16, 185, 129, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
        animate={{ 
          backgroundPosition: ['0 0', '50px 50px']
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      />

      {/* Scan lines */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, rgba(16, 185, 129, 0.05) 50%, transparent 100%)',
        }}
        animate={{ y: ['-100%', '100%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6">
        {/* Logo and Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              boxShadow: [
                '0 0 30px rgba(16, 185, 129, 0.3)',
                '0 0 60px rgba(16, 185, 129, 0.6)',
                '0 0 30px rgba(16, 185, 129, 0.3)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl flex items-center justify-center border-2 border-emerald-400 shadow-2xl"
          >
            <FaStethoscope className="text-white text-4xl" />
          </motion.div>
          
          <h1 className="text-5xl md:text-6xl font-black text-white mb-3 tracking-tight">
            <span className="text-emerald-400">MEDICAL</span> AI
          </h1>
          <p className="text-emerald-300 font-mono text-sm md:text-base">
            Advanced Medical Intelligence System
          </p>
        </motion.div>

        {/* Loading Steps */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {loadingSteps.map((step, index) => {
            const StepIcon = step.icon;
            const isActive = (progress / 100) * loadingSteps.length > index;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  boxShadow: isActive ? '0 0 20px rgba(16, 185, 129, 0.5)' : 'none'
                }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-4 rounded-lg border-2 ${
                  isActive 
                    ? 'bg-gradient-to-br from-emerald-600/20 to-teal-700/20 border-emerald-400' 
                    : 'bg-slate-800/50 border-slate-700'
                } text-center`}
              >
                <StepIcon className={`text-2xl mx-auto mb-2 ${
                  isActive ? 'text-emerald-400' : 'text-slate-500'
                }`} />
                <p className={`text-xs font-mono ${
                  isActive ? 'text-emerald-300' : 'text-slate-400'
                }`}>
                  {step.label}
                </p>
                {isActive && (
                  <motion.div
                    className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-emerald-400 font-mono text-sm">{status}</span>
            <span className="text-slate-400 font-mono text-sm">{Math.round(progress)}%</span>
          </div>
          <div className="h-3 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <motion.div
                className="h-full w-20 bg-white/30"
                animate={{ x: ['-100%', '400%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          </div>
        </div>

        {/* Terminal Output */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-slate-900 rounded-lg border-2 border-slate-700 p-4 font-mono text-xs overflow-hidden"
        >
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-700">
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-red-500"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
            </div>
            <span className="text-slate-400">system-terminal</span>
          </div>
          <div className="space-y-1 text-slate-300">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {'>'} Initializing Medical AI System...
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              {'>'} Connection speed: <span className="text-emerald-400">{speed}</span>
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
            >
              {'>'} Loading medical knowledge base...
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.0 }}
            >
              {'>'} Security protocols: <span className="text-green-400">ACTIVE</span>
            </motion.p>
            <AnimatePresence>
              {progress >= 100 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-emerald-400"
                >
                  {'>'} System ready. Launching interface...
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <motion.div
            className="inline-block w-2 h-4 bg-emerald-400 mt-2"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.div>

        {/* Speed Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 text-center"
        >
          <p className="text-slate-500 text-xs font-mono">
            Connection: <span className="text-emerald-400">{speed}</span> • 
            Load Time: <span className="text-emerald-400">{(loadingTime / 1000).toFixed(1)}s</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoadingPage;

