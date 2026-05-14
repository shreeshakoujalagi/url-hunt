import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShieldAlert, ShieldCheck, AlertTriangle, Terminal, Activity, Server } from 'lucide-react';
import axios from 'axios';

const UrlScannerPage = () => {
  const [url, setUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [scanProgress, setScanProgress] = useState(0);

  const handleScan = async (e) => {
    e.preventDefault();
    if (!url) return;

    setIsScanning(true);
    setResult(null);
    setError('');
    setScanProgress(0);

    // Simulate progress
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    try {
      // API call to backend
      const response = await axios.post('http://localhost:8000/scan', { url });
      clearInterval(interval);
      setScanProgress(100);
      
      setTimeout(() => {
        setResult(response.data);
        setIsScanning(false);
      }, 500);
    } catch (err) {
      clearInterval(interval);
      setError('Failed to scan URL. Ensure the backend is running.');
      setIsScanning(false);
    }
  };

  const getRiskColor = (risk) => {
    switch (risk?.toLowerCase()) {
      case 'low': return 'text-cyber-neonGreen border-cyber-neonGreen';
      case 'medium': return 'text-cyber-neonYellow border-cyber-neonYellow';
      case 'high': return 'text-cyber-neonRed border-cyber-neonRed';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  const getRiskBg = (risk) => {
    switch (risk?.toLowerCase()) {
      case 'low': return 'bg-cyber-neonGreen/10';
      case 'medium': return 'bg-cyber-neonYellow/10';
      case 'high': return 'bg-cyber-neonRed/10';
      default: return 'bg-gray-800';
    }
  };

  const getRiskIcon = (risk) => {
    switch (risk?.toLowerCase()) {
      case 'low': return <ShieldCheck className="text-cyber-neonGreen w-16 h-16" />;
      case 'medium': return <AlertTriangle className="text-cyber-neonYellow w-16 h-16" />;
      case 'high': return <ShieldAlert className="text-cyber-neonRed w-16 h-16" />;
      default: return <ShieldAlert className="text-gray-400 w-16 h-16" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 font-mono">
          <span className="text-cyber-neonBlue">{"<"}</span> URL Threat Scanner <span className="text-cyber-neonBlue">{"/>"}</span>
        </h1>
        <p className="text-gray-400">Analyze any link for phishing, malware, or suspicious activity.</p>
      </div>

      {/* Input Section */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-panel-glow p-8"
      >
        <form onSubmit={handleScan} className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="text-cyber-neonBlue" size={20} />
            </div>
            <input
              type="url"
              required
              placeholder="Enter URL (e.g., https://example.com)"
              className="w-full bg-cyber-darker border border-cyber-neonBlue/30 rounded-lg py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-neonBlue focus:ring-1 focus:ring-cyber-neonBlue transition-all"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={isScanning}
            />
          </div>
          <button
            type="submit"
            disabled={isScanning}
            className="bg-cyber-neonBlue hover:bg-cyber-neonBlue/80 text-cyber-darker font-bold py-4 px-8 rounded-lg transition-all duration-300 disabled:opacity-50 whitespace-nowrap flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_rgba(0,240,255,0.6)]"
          >
            {isScanning ? (
              <>
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                  <Activity size={20} />
                </motion.div>
                ANALYZING...
              </>
            ) : (
              'INITIATE SCAN'
            )}
          </button>
        </form>

        {/* Progress Bar */}
        <AnimatePresence>
          {isScanning && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6"
            >
              <div className="flex justify-between text-xs font-mono text-cyber-neonBlue mb-2">
                <span>ANALYSIS IN PROGRESS</span>
                <span>{scanProgress}%</span>
              </div>
              <div className="w-full bg-cyber-darker rounded-full h-2 border border-cyber-neonBlue/20">
                <motion.div 
                  className="bg-cyber-neonBlue h-full rounded-full shadow-[0_0_10px_rgba(0,240,255,0.8)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${scanProgress}%` }}
                />
              </div>
              <div className="flex gap-4 mt-4 text-xs font-mono text-gray-400">
                <span className="flex items-center gap-1"><Terminal size={12} /> Extracting features...</span>
                <span className="flex items-center gap-1"><Server size={12} /> Querying ML model...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <div className="mt-6 p-4 bg-cyber-neonRed/10 border border-cyber-neonRed/50 rounded-lg text-cyber-neonRed flex items-center gap-2">
            <AlertTriangle size={20} /> {error}
          </div>
        )}
      </motion.div>

      {/* Result Section */}
      <AnimatePresence>
        {result && !isScanning && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`glass-panel border-t-4 p-8 ${getRiskColor(result.risk_level).split(' ')[1]}`}
          >
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              {/* Icon Status */}
              <div className={`p-6 rounded-full ${getRiskBg(result.risk_level)} border border-white/10 flex items-center justify-center`}>
                {getRiskIcon(result.risk_level)}
              </div>
              
              <div className="flex-grow text-center md:text-left">
                <h2 className="text-sm font-mono text-gray-400 mb-1">THREAT DETECTION RESULT</h2>
                <h3 className={`text-4xl font-bold mb-2 uppercase ${getRiskColor(result.risk_level).split(' ')[0]} ${result.risk_level === 'High' ? 'text-glow-red' : result.risk_level === 'Low' ? 'text-glow-green' : 'text-glow'}`}>
                  {result.prediction}
                </h3>
                <p className="text-gray-300 bg-cyber-darker p-3 rounded border border-white/5 inline-block font-mono text-sm break-all">
                  {url}
                </p>
              </div>

              {/* Confidence Meter */}
              <div className="flex flex-col items-center justify-center min-w-[120px]">
                <div className="relative w-24 h-24">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-cyber-darker" />
                    <circle 
                      cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" 
                      strokeDasharray={251.2} strokeDashoffset={251.2 - (251.2 * result.confidence) / 100}
                      className={getRiskColor(result.risk_level).split(' ')[0]} 
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-xl font-bold">{result.confidence}%</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-gray-400 mt-2">CONFIDENCE</span>
              </div>
            </div>

            {/* Details */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-cyber-darker rounded-lg p-5 border border-white/5">
                <h4 className="text-cyber-neonBlue font-mono text-sm mb-4 border-b border-white/10 pb-2">SECURITY INDICATORS</h4>
                <ul className="space-y-3">
                  {Object.entries(result.features || {}).map(([key, val]) => (
                    <li key={key} className="flex justify-between items-center text-sm">
                      <span className="text-gray-400 font-mono capitalize">{key.replace('_', ' ')}</span>
                      <span className={`font-bold ${typeof val === 'boolean' ? (val ? 'text-cyber-neonGreen' : 'text-cyber-neonRed') : 'text-white'}`}>
                        {typeof val === 'boolean' ? (val ? 'YES' : 'NO') : val}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-cyber-darker rounded-lg p-5 border border-white/5 flex flex-col">
                <h4 className="text-cyber-neonBlue font-mono text-sm mb-4 border-b border-white/10 pb-2">RECOMMENDATION</h4>
                <div className="flex-grow flex items-center">
                  <p className="text-gray-300 leading-relaxed">
                    {result.recommendation}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UrlScannerPage;
