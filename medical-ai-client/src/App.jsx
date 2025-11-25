import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingPage from './components/LoadingPage';
import Header from './components/Header';
import Disclaimer from './components/Disclaimer';
import ChatInterface from './components/ChatInterface';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingPage key="loading" onComplete={handleLoadingComplete} />
        ) : (
          <div 
            key="app"
            className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col"
          >
            <Header />
            <Disclaimer />
            <main className="flex-1 flex flex-col max-w-7xl w-full mx-auto my-6 px-4">
              <div className="flex-1 flex flex-col rounded-xl shadow-2xl overflow-hidden bg-slate-900 border-2 border-slate-700">
                {/* Terminal-style top bar */}
                <div className="bg-slate-800 border-b-2 border-slate-700 px-4 py-2 flex items-center gap-2">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-xs text-slate-400 font-mono">medical-ai-terminal</span>
                  </div>
                  <div className="w-12"></div>
                </div>
                
                <div className="flex-1 flex flex-col overflow-hidden">
                  <ChatInterface />
                </div>
              </div>
            </main>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
