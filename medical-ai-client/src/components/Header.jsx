import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaStethoscope, FaBolt } from 'react-icons/fa';
import { useEffect, useRef } from 'react';

const Header = () => {
  const headerRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);
  
  const rotateX = useTransform(ySpring, [-0.5, 0.5], [17.5, -17.5]);
  const rotateY = useTransform(xSpring, [-0.5, 0.5], [-17.5, 17.5]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!headerRef.current) return;
      
      const rect = headerRef.current.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const centerX = rect.left + width / 2;
      const centerY = rect.top + height / 2;
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;
      const rotateXValue = (distanceY / (height / 2)) * 0.5;
      const rotateYValue = (distanceX / (width / 2)) * 0.5;
      
      x.set(rotateYValue);
      y.set(rotateXValue);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [x, y]);

  return (
    <motion.header 
      ref={headerRef}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="bg-gradient-to-r from-emerald-900 via-teal-800 to-cyan-800 border-b-4 border-emerald-400 shadow-2xl relative overflow-hidden"
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400 rounded-full"
            initial={{
              x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1000,
              y: Math.random() * 100,
              opacity: 0
            }}
            animate={{
              y: [null, Math.random() * 100 + 100],
              opacity: [0, 0.6, 0],
              scale: [0, 1.5, 0]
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

      {/* Animated gradient overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent"
        animate={{
          x: ['-100%', '200%']
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      <div className="max-w-7xl mx-auto px-6 py-4 relative z-10">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center gap-4"
            initial={{ x: -50, opacity: 0, rotateY: -90 }}
            animate={{ x: 0, opacity: 1, rotateY: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          >
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              {/* Multiple glowing rings */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 bg-emerald-400 rounded-full blur-lg"
                  animate={{
                    scale: [1 + i * 0.3, 1.5 + i * 0.3, 1 + i * 0.3],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{
                    duration: 2 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.3
                  }}
                />
              ))}
              <motion.div 
                className="relative bg-emerald-500 p-3 rounded-full"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <FaStethoscope className="text-white text-2xl" />
              </motion.div>
            </motion.div>
            <div>
              <motion.h1 
                className="text-2xl font-black text-white tracking-tight"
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
                MEDICAL<span className="text-emerald-300">AI</span>
              </motion.h1>
              <motion.div 
                className="flex items-center gap-2 mt-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <motion.div 
                  className="w-2 h-2 bg-green-400 rounded-full"
                  animate={{ 
                    scale: [1, 1.5, 1],
                    boxShadow: [
                      '0 0 0 0 rgba(74, 222, 128, 0.7)',
                      '0 0 0 10px rgba(74, 222, 128, 0)',
                      '0 0 0 0 rgba(74, 222, 128, 0)'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.span 
                  className="text-xs text-emerald-200 font-mono"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  SYSTEM ONLINE
                </motion.span>
              </motion.div>
            </div>
          </motion.div>
          
          <motion.div 
            className="hidden md:flex items-center gap-6"
            initial={{ x: 50, opacity: 0, rotateY: 90 }}
            animate={{ x: 0, opacity: 1, rotateY: 0 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
          >
            <motion.div 
              className="text-right"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="text-xs text-emerald-300 font-mono"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                RESPONSE TIME
              </motion.div>
              <motion.div 
                className="text-white font-bold flex items-center gap-2"
                whileHover={{ x: 5 }}
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <FaBolt className="text-emerald-400" />
                </motion.div>
                <motion.span 
                  className="font-mono"
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  ~2.3s
                </motion.span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
