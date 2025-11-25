import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { FaPaperPlane, FaTerminal, FaStar } from 'react-icons/fa';
import LoadingSpinner from './LoadingSpinner';

const MessageInput = ({ onSend, isLoading }) => {
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef(null);
  const containerRef = useRef(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set((e.clientX - centerX) / 20);
      y.set((e.clientY - centerY) / 20);
    };

    if (isFocused) {
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    } else {
      x.set(0);
      y.set(0);
    }
  }, [isFocused, x, y]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSend(input.trim());
      setInput('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  return (
    <motion.div 
      ref={containerRef}
      className="bg-gradient-to-t from-slate-900 to-slate-950 border-t-2 border-emerald-500/50 p-6 shadow-2xl relative overflow-hidden"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
    >
      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400 rounded-full"
            initial={{
              x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1000,
              y: Math.random() * 200,
              opacity: 0
            }}
            animate={{
              y: [null, Math.random() * 200 + 200],
              opacity: [0, 0.8, 0],
              scale: [0, 1.5, 0],
              x: [null, typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1000]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Gradient sweep */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent pointer-events-none"
        animate={{
          x: ['-100%', '200%']
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      <form onSubmit={handleSubmit} className="max-w-5xl mx-auto relative z-10">
        {/* Terminal-style prompt with animation */}
        <motion.div 
          className="flex items-center gap-2 mb-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <FaTerminal className="text-emerald-400 text-sm" />
          </motion.div>
          <motion.span 
            className="text-emerald-400 font-mono text-xs"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            USER_INPUT
          </motion.span>
          <motion.div
            className="w-2 h-4 bg-emerald-400"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.div>
        
        <motion.div 
          className={`relative transition-all duration-300`}
          style={{
            x: springX,
            y: springY,
            rotateX: useSpring(isFocused ? 5 : 0, { stiffness: 300 }),
            rotateY: useSpring(isFocused ? -5 : 0, { stiffness: 300 }),
            transformStyle: "preserve-3d"
          }}
        >
          <div className="relative">
            {/* Glow effect when focused */}
            <AnimatePresence>
              {isFocused && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute -inset-1 bg-gradient-to-r from-emerald-500/50 via-teal-500/50 to-cyan-500/50 rounded-lg blur-xl"
                />
              )}
            </AnimatePresence>

            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Enter your medical query..."
              disabled={isLoading}
              rows={1}
              className="w-full px-5 py-4 bg-slate-900 border-2 border-slate-700 rounded-lg focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 resize-none disabled:bg-slate-950 disabled:cursor-not-allowed text-sm md:text-base text-white placeholder-slate-500 font-mono transition-all duration-200 shadow-inner relative z-10"
              style={{ minHeight: '56px', maxHeight: '200px' }}
            />
            
            {/* Shimmer effect on textarea */}
            {isFocused && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent rounded-lg pointer-events-none"
                animate={{
                  x: ['-100%', '200%']
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            )}
            
            {/* Character count with animation */}
            <AnimatePresence>
              {input.trim() && (
                <motion.div
                  initial={{ opacity: 0, scale: 0, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0, y: 10 }}
                  className="absolute bottom-2 right-2 text-xs text-slate-500 font-mono bg-slate-800 px-2 py-1 rounded border border-slate-700"
                  whileHover={{ scale: 1.1 }}
                >
                  {input.length}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Submit button with complex animations */}
          <motion.button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`mt-3 w-full px-6 py-4 rounded-lg font-bold transition-all duration-200 flex items-center justify-center gap-3 shadow-lg relative overflow-hidden ${
              input.trim() && !isLoading
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-2 border-emerald-400 cursor-pointer'
                : 'bg-slate-800 text-slate-500 border-2 border-slate-700 cursor-not-allowed'
            }`}
            whileHover={input.trim() && !isLoading ? {
              scale: 1.02,
              boxShadow: '0 10px 30px rgba(16, 185, 129, 0.4)'
            } : {}}
            whileTap={input.trim() && !isLoading ? { scale: 0.98 } : {}}
          >
            {/* Button shine effect */}
            {input.trim() && !isLoading && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ['-100%', '200%']
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            )}
            
            {isLoading ? (
              <>
                <LoadingSpinner />
                <motion.span 
                  className="font-mono relative z-10"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  PROCESSING...
                </motion.span>
              </>
            ) : (
              <>
                <motion.div
                  animate={{ 
                    rotate: [0, 15, -15, 0],
                    y: [0, -3, 0]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative z-10"
                >
                  <FaPaperPlane className="text-lg" />
                </motion.div>
                <motion.span 
                  className="font-mono relative z-10"
                  animate={input.trim() ? {
                    backgroundPosition: ['0%', '100%'],
                  } : {}}
                  style={input.trim() ? {
                    background: 'linear-gradient(90deg, #fff, #10b981, #fff)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  } : {}}
                >
                  SUBMIT QUERY
                </motion.span>
              </>
            )}
          </motion.button>
        </motion.div>
        
        <motion.div 
          className="mt-3 flex items-center justify-between text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <motion.span 
            className="text-slate-500 font-mono"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Press Enter to send, Shift+Enter for new line
          </motion.span>
          <motion.div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <FaStar className="text-emerald-400 text-xs" />
            </motion.div>
            <motion.span 
              className="text-emerald-400 font-mono"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              [SYSTEM READY]
            </motion.span>
          </motion.div>
        </motion.div>
      </form>
    </motion.div>
  );
};

export default MessageInput;
