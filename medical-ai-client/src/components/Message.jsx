import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { FaUserMd, FaRobot } from 'react-icons/fa';
import { useState } from 'react';

const Message = ({ message, index }) => {
  const isUser = message.sender === 'user';
  const [isHovered, setIsHovered] = useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const rotateX = useTransform(y, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e) => {
    if (!isHovered) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    x.set(distanceX / 50);
    y.set(distanceY / 50);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        x: isUser ? 100 : -100,
        y: 50,
        scale: 0.8,
        rotateX: isUser ? -15 : 15
      }}
      animate={{ 
        opacity: 1, 
        x: 0,
        y: 0,
        scale: 1,
        rotateX: 0
      }}
      exit={{ 
        opacity: 0, 
        scale: 0.8,
        x: isUser ? 50 : -50,
        transition: { duration: 0.3 }
      }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100,
        damping: 15
      }}
      className={`mb-6 ${isUser ? 'pr-8' : 'pl-8'}`}
    >
      <div className={`flex gap-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar with complex animations */}
        <motion.div 
          className="relative flex-shrink-0"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            delay: index * 0.1 + 0.2, 
            type: "spring",
            stiffness: 200,
            damping: 15
          }}
        >
          {/* Pulsing rings */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className={`absolute inset-0 rounded-lg ${
                isUser ? 'bg-emerald-400' : 'bg-slate-500'
              }`}
              animate={{
                scale: [1, 1.5 + i * 0.3, 1],
                opacity: [0.4, 0, 0.4]
              }}
              transition={{
                duration: 2 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3
              }}
            />
          ))}
          
          <motion.div
            className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              isUser 
                ? 'bg-gradient-to-br from-emerald-600 to-teal-700 shadow-lg shadow-emerald-500/50' 
                : 'bg-gradient-to-br from-slate-700 to-slate-800 shadow-lg shadow-slate-700/50'
            } border-2 ${
              isUser ? 'border-emerald-400' : 'border-slate-500'
            } relative z-10`}
            whileHover={{ 
              scale: 1.15,
              rotate: [0, -10, 10, -10, 0],
              boxShadow: isUser 
                ? '0 0 30px rgba(16, 185, 129, 0.8)'
                : '0 0 30px rgba(148, 163, 184, 0.8)'
            }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            {isUser ? (
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <FaUserMd className="text-white text-lg" />
              </motion.div>
            ) : (
              <motion.div
                animate={{ 
                  y: [0, -5, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <FaRobot className="text-emerald-300 text-lg" />
              </motion.div>
            )}
          </motion.div>
          
          {!isUser && (
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full"
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [1, 0.5, 1],
                boxShadow: [
                  '0 0 0 0 rgba(16, 185, 129, 0.7)',
                  '0 0 0 10px rgba(16, 185, 129, 0)',
                  '0 0 0 0 rgba(16, 185, 129, 0)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </motion.div>

        {/* Message Content with 3D tilt */}
        <motion.div 
          className={`flex-1 ${isUser ? 'text-right' : 'text-left'}`}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
            perspective: 1000
          }}
        >
          <motion.div 
            className={`inline-block max-w-[85%] md:max-w-[75%] ${
              isUser ? 'bg-gradient-to-br from-emerald-600 to-teal-700' : 'bg-gradient-to-br from-slate-800 to-slate-900'
            } rounded-2xl ${
              isUser ? 'rounded-tr-sm' : 'rounded-tl-sm'
            } p-4 shadow-xl border-2 ${
              isUser ? 'border-emerald-400/50' : 'border-slate-600/50'
            } relative overflow-hidden`}
            whileHover={{ 
              scale: 1.02,
              boxShadow: isUser
                ? '0 20px 40px rgba(16, 185, 129, 0.3)'
                : '0 20px 40px rgba(0, 0, 0, 0.5)'
            }}
          >
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
              initial={{ x: '-100%' }}
              animate={{ x: '200%' }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatDelay: 2,
                ease: "easeInOut"
              }}
            />

            {/* Terminal-style header for AI messages */}
            {!isUser && (
              <motion.div 
                className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-700"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                <div className="flex gap-1.5">
                  {['red', 'yellow', 'green'].map((color, i) => (
                    <motion.div
                      key={i}
                      className={`w-2 h-2 rounded-full bg-${color}-500`}
                      animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0.7, 1, 0.7]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.3
                      }}
                    />
                  ))}
                </div>
                <motion.span 
                  className="text-xs text-slate-400 font-mono"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  AI_RESPONSE
                </motion.span>
              </motion.div>
            )}
            
            {isUser ? (
              <motion.p 
                className="text-white text-sm md:text-base leading-relaxed font-medium relative z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.4 }}
              >
                {message.text}
              </motion.p>
            ) : (
              <motion.div 
                className="text-slate-100 text-sm md:text-base prose prose-invert max-w-none relative z-10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.4 }}
              >
                <ReactMarkdown
                  components={{
                    p: ({ children }) => (
                      <motion.p 
                        className="mb-3 last:mb-0 leading-relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        {children}
                      </motion.p>
                    ),
                    ul: ({ children }) => <ul className="list-disc list-inside mb-3 space-y-1.5 ml-2">{children}</ul>,
                    ol: ({ children }) => <ol className="list-decimal list-inside mb-3 space-y-1.5 ml-2">{children}</ol>,
                    li: ({ children }) => <li className="text-slate-200">{children}</li>,
                    strong: ({ children }) => <strong className="font-bold text-white">{children}</strong>,
                    em: ({ children }) => <em className="italic text-emerald-300">{children}</em>,
                    code: ({ children }) => (
                      <code className="bg-slate-900 text-emerald-400 px-2 py-1 rounded text-xs font-mono border border-slate-700">
                        {children}
                      </code>
                    ),
                    h1: ({ children }) => <h1 className="text-xl font-bold mb-3 mt-4 text-white border-b border-slate-700 pb-2">{children}</h1>,
                    h2: ({ children }) => <h2 className="text-lg font-bold mb-2 mt-3 text-white">{children}</h2>,
                    h3: ({ children }) => <h3 className="text-base font-bold mb-2 mt-2 text-emerald-300">{children}</h3>,
                  }}
                >
                  {message.text}
                </ReactMarkdown>
              </motion.div>
            )}
          </motion.div>
          
          {/* Timestamp with fade */}
          <motion.div 
            className={`mt-1.5 text-xs text-slate-500 font-mono ${isUser ? 'text-right' : 'text-left'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.6 }}
          >
            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Message;
