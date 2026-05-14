import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldAlert, Crosshair, Zap, Lock, Database, Server, Activity } from 'lucide-react';

const LandingPage = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const features = [
    { icon: <Zap size={32} className="text-cyber-neonBlue" />, title: 'Real-Time Analysis', desc: 'Instant URL scanning using advanced Machine Learning models.' },
    { icon: <ShieldAlert size={32} className="text-cyber-neonRed" />, title: 'Threat Detection', desc: 'Identify phishing, malware, and suspicious domains with high accuracy.' },
    { icon: <Crosshair size={32} className="text-cyber-neonGreen" />, title: 'Zero-Day Protection', desc: 'AI pattern recognition detects previously unknown threats.' },
  ];

  return (
    <div className="flex flex-col gap-24 pb-12">
      {/* Hero Section */}
      <section className="relative pt-20 pb-10 flex flex-col items-center text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="absolute -top-20 -z-10 w-96 h-96 bg-cyber-neonBlue/20 rounded-full blur-[100px]"
        />
        
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyber-neonBlue/30 bg-cyber-neonBlue/10 text-cyber-neonBlue mb-8"
          {...fadeIn}
        >
          <Activity size={16} />
          <span className="text-sm font-mono tracking-wide">SOC-GRADE INTELLIGENCE</span>
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl font-bold font-sans mb-6 tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          AI-Powered <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-neonBlue to-cyber-neonGreen text-glow">
            Phishing Detection
          </span>
        </motion.h1>

        <motion.p 
          className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Protect your digital perimeter with our advanced machine learning engine. 
          Instantly analyze URLs for zero-day phishing threats and malicious intent.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link 
            to="/scanner" 
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-cyber-neonBlue border-2 border-cyber-neonBlue rounded-lg hover:bg-transparent hover:text-cyber-neonBlue hover:shadow-[0_0_20px_rgba(0,240,255,0.5)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyber-neonBlue"
          >
            <ScanIcon className="mr-2 h-5 w-5 group-hover:animate-pulse" />
            INITIATE SCAN
          </Link>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'URLs Scanned', value: '1.2M+', icon: <Database className="text-cyber-neonBlue" /> },
          { label: 'Threats Blocked', value: '485K', icon: <Lock className="text-cyber-neonGreen" /> },
          { label: 'Detection Rate', value: '99.8%', icon: <Server className="text-cyber-neonRed" /> },
        ].map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel-glow p-6 flex items-center justify-between"
          >
            <div>
              <p className="text-gray-400 text-sm font-mono mb-1">{stat.label}</p>
              <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
            </div>
            <div className="p-4 bg-white/5 rounded-lg border border-white/10">
              {stat.icon}
            </div>
          </motion.div>
        ))}
      </section>

      {/* Features Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Core <span className="text-cyber-neonBlue">Capabilities</span></h2>
          <p className="text-gray-400">Enterprise-grade security features for ultimate protection.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glass-panel p-8 hover:-translate-y-2 transition-transform duration-300 border-t-4 border-t-cyber-neonBlue"
            >
              <div className="mb-6 inline-block p-4 bg-white/5 rounded-xl">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

const ScanIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
  </svg>
);

export default LandingPage;
