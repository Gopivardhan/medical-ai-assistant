import { motion } from 'framer-motion';
import { FaExclamationCircle } from 'react-icons/fa';

const Disclaimer = () => {
  return (
    <motion.div 
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      className="bg-gradient-to-r from-amber-900 via-orange-800 to-red-800 border-y-2 border-amber-400 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 py-2">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <FaExclamationCircle className="text-amber-300 text-lg flex-shrink-0" />
          </motion.div>
          <div className="flex-1">
            <p className="text-amber-100 font-bold text-xs md:text-sm tracking-wide">
              <span className="text-amber-300 font-black">[DISCLAIMER]</span> For informational purposes only. Not a substitute for professional medical advice.
            </p>
          </div>
          <div className="hidden md:block w-32 h-1 bg-amber-400/30 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-amber-400"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Disclaimer;
