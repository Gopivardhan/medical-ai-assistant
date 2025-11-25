import { AnimatePresence } from 'framer-motion';
import Message from './Message';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { FaTerminal } from 'react-icons/fa';
import { useEffect, useRef } from 'react';

const FloatingOrb = ({ delay, duration, size }) => {
  const x = useMotionValue(Math.random() * 100);
  const y = useMotionValue(Math.random() * 100);
  const springX = useSpring(x, { stiffness: 50, damping: 20 });
  const springY = useSpring(y, { stiffness: 50, damping: 20 });
  
  useEffect(() => {
    const interval = setInterval(() => {
      x.set(Math.random() * 100);
      y.set(Math.random() * 100);
    }, duration * 1000);
    
    return () => clearInterval(interval);
  }, [x, y, duration]);

  return (
    <motion.div
      className="absolute rounded-full blur-xl opacity-20"
      style={{
        width: size,
        height: size,
        x: springX,
        y: springY,
        background: 'radial-gradient(circle, rgba(16, 185, 129, 0.4), transparent)',
      }}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.1, 0.3, 0.1]
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
    />
  );
};

const MessageDisplay = ({ messages }) => {
  const containerRef = useRef(null);

  return (
    <div 
      ref={containerRef}
      className="flex-1 overflow-y-auto bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative"
    >
      {/* Floating orbs */}
      {[...Array(8)].map((_, i) => (
        <FloatingOrb 
          key={i} 
          delay={i * 0.5} 
          duration={3 + Math.random() * 2}
          size={80 + Math.random() * 120}
        />
      ))}

      {/* Animated grid pattern */}
      <motion.div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px)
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
      
      {/* Multiple scan lines */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(to bottom, transparent ${i * 33}%, rgba(16, 185, 129, 0.03) ${50 + i * 10}%, transparent ${100 - i * 33}%)`,
          }}
          animate={{ 
            y: ['-100%', '100%'],
            opacity: [0, 0.5, 0]
          }}
          transition={{ 
            duration: 8 + i * 2, 
            repeat: Infinity, 
            ease: "linear",
            delay: i * 2
          }}
        />
      ))}

      {/* Data stream effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-emerald-400/10 font-mono text-xs"
            initial={{
              x: `${(i * 5) % 100}%`,
              y: '-10%',
              opacity: 0
            }}
            animate={{
              y: '110%',
              opacity: [0, 0.3, 0]
            }}
            transition={{
              duration: 10 + Math.random() * 5,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "linear"
            }}
          >
            {Math.random().toString(36).substring(7)}
          </motion.div>
        ))}
      </div>
      
      <div className="relative z-10 py-8">
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {messages.map((message, index) => (
              <Message key={`${index}-${message.text.substring(0, 10)}`} message={message} index={index} />
            ))}
          </AnimatePresence>
          
          {messages.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center h-full py-20 px-4"
            >
              <motion.div
                className="relative"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {/* Glowing rings */}
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0 rounded-2xl border-2 border-emerald-400"
                    animate={{
                      scale: [1 + i * 0.2, 1.3 + i * 0.2, 1 + i * 0.2],
                      opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{
                      duration: 3 + i,
                      repeat: Infinity,
                      delay: i * 0.5
                    }}
                  />
                ))}
                <motion.div
                  className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl flex items-center justify-center border-2 border-emerald-400 shadow-2xl relative z-10"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <FaTerminal className="text-white text-4xl" />
                </motion.div>
              </motion.div>
              
              <div className="text-center space-y-4 max-w-md">
                <motion.h3 
                  className="text-2xl font-black text-white mb-2 tracking-tight"
                  animate={{
                    backgroundPosition: ['0%', '100%'],
                  }}
                  style={{
                    background: 'linear-gradient(90deg, #fff, #10b981, #fff)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  <span className="text-emerald-400">MEDICAL</span> AI SYSTEM
                </motion.h3>
                <div className="space-y-2">
                  {['Initializing medical assistant...', 'Loading neural networks...', 'Ready to process queries'].map((text, i) => (
                    <motion.p 
                      key={i}
                      className="text-slate-400 font-mono text-sm"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: [0.5, 1, 0.5], x: 0 }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                        delay: i * 0.7
                      }}
                    >
                      {'>'} {text}
                    </motion.p>
                  ))}
                </div>
                <motion.div 
                  className="mt-6 pt-6 border-t border-slate-700"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <p className="text-slate-500 text-xs font-mono">
                    Type your medical question below to begin
                  </p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageDisplay;
