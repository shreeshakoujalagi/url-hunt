import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Mail, Link, QrCode, Cpu, AlertCircle } from 'lucide-react';

const AboutPhishingPage = () => {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-10 pb-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-mono mb-4 text-white">Understanding <span className="text-cyber-neonRed">Phishing</span></h1>
        <p className="text-gray-400">Knowledge is your first line of defense against cyber threats.</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8"
      >
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Shield className="text-cyber-neonBlue" /> What is Phishing?</h2>
        <p className="text-gray-300 leading-relaxed">
          Phishing is a type of social engineering attack often used to steal user data, including login credentials and credit card numbers. 
          It occurs when an attacker, masquerading as a trusted entity, dupes a victim into opening an email, instant message, or text message.
          The recipient is then tricked into clicking a malicious link, which can lead to the installation of malware, the freezing of the system as part of a ransomware attack, or the revealing of sensitive information.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Email Phishing", icon: <Mail className="text-cyber-neonBlue w-8 h-8" />, desc: "The most common form. Attackers send thousands of fraudulent emails to gather significant amounts of information or money." },
          { title: "URL Phishing", icon: <Link className="text-cyber-neonYellow w-8 h-8" />, desc: "Links designed to look like legitimate sites. They often use typo-squatting or homoglyphs to trick users into entering credentials." },
          { title: "QR Phishing (Quishing)", icon: <QrCode className="text-cyber-neonGreen w-8 h-8" />, desc: "Malicious QR codes that direct victims to fake websites or trigger malware downloads on mobile devices." }
        ].map((type, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
            className="glass-panel p-6 border-t-2 border-t-cyber-neonBlue"
          >
            <div className="mb-4">{type.icon}</div>
            <h3 className="text-lg font-bold mb-2">{type.title}</h3>
            <p className="text-sm text-gray-400">{type.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="glass-panel p-8"
      >
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><Cpu className="text-cyber-neonGreen" /> How Our AI Detects Threats</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Traditional signature-based detection is no longer sufficient against modern, dynamic phishing campaigns. URL HUNT uses a Machine Learning approach to analyze URLs in real-time.
            </p>
            <ul className="space-y-3 text-sm text-gray-400 list-disc pl-5">
              <li>Analyzes URL structure and length.</li>
              <li>Detects suspicious characters and entropy.</li>
              <li>Checks for IP address usage instead of domain names.</li>
              <li>Identifies lack of HTTPS or recent domain registration.</li>
              <li>Evaluates deep linguistic patterns using Natural Language Processing.</li>
            </ul>
          </div>
          <div className="bg-cyber-darker p-4 rounded-lg border border-white/5 font-mono text-xs text-cyber-neonBlue overflow-hidden">
            <div className="mb-2 text-gray-500">// Feature Extraction Logic</div>
            <div>{`def extract_features(url):`}</div>
            <div className="pl-4">{`features = {}`}</div>
            <div className="pl-4">{`features['length'] = len(url)`}</div>
            <div className="pl-4">{`features['has_https'] = 1 if 'https' in url else 0`}</div>
            <div className="pl-4">{`features['special_chars'] = count_special(url)`}</div>
            <div className="pl-4">{`features['is_ip'] = check_ip(url)`}</div>
            <div className="pl-4">{`...`}</div>
            <div className="pl-4">{`return ml_model.predict(features)`}</div>
            <div className="mt-2 text-cyber-neonGreen animate-pulse">{`> Prediction: PHISHING_DETECTED (98.5%)`}</div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="glass-panel-glow border-cyber-neonBlue p-8"
      >
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><AlertCircle className="text-cyber-neonBlue" /> Prevention Tips</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-300">
          <div className="flex items-start gap-2">
            <Shield className="text-cyber-neonGreen shrink-0 mt-1" size={16} />
            <p className="text-sm">Always verify the sender's email address, not just the display name.</p>
          </div>
          <div className="flex items-start gap-2">
            <Shield className="text-cyber-neonGreen shrink-0 mt-1" size={16} />
            <p className="text-sm">Hover over links to see the actual destination URL before clicking.</p>
          </div>
          <div className="flex items-start gap-2">
            <Shield className="text-cyber-neonGreen shrink-0 mt-1" size={16} />
            <p className="text-sm">Enable Multi-Factor Authentication (MFA) on all important accounts.</p>
          </div>
          <div className="flex items-start gap-2">
            <Shield className="text-cyber-neonGreen shrink-0 mt-1" size={16} />
            <p className="text-sm">Use a trusted AI URL Scanner (like URL HUNT) for suspicious links.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AboutPhishingPage;
