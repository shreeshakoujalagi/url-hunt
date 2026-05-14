import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Send, MapPin, Phone } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate send
    setTimeout(() => {
      setIsSent(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSent(false), 5000);
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Contact Info */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
        className="flex flex-col justify-center"
      >
        <h1 className="text-4xl font-bold font-sans mb-6">Secure <span className="text-cyber-neonBlue">Communications</span></h1>
        <p className="text-gray-400 mb-10 leading-relaxed">
          Need enterprise integration or have questions about our ML models? Initiate a secure communication channel with our cybersecurity team.
        </p>

        <div className="space-y-6">
          <div className="flex items-center gap-4 p-4 glass-panel border-l-2 border-l-cyber-neonBlue">
            <Mail className="text-cyber-neonBlue" size={24} />
            <div>
              <h3 className="font-bold text-white">Encrypted Email</h3>
              <p className="text-gray-400 text-sm">secops@urlhunt.ai</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 p-4 glass-panel border-l-2 border-l-cyber-neonGreen">
            <Phone className="text-cyber-neonGreen" size={24} />
            <div>
              <h3 className="font-bold text-white">Emergency Hotline</h3>
              <p className="text-gray-400 text-sm">+1 (555) SOC-TEAM</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 glass-panel border-l-2 border-l-cyber-neonYellow">
            <MapPin className="text-cyber-neonYellow" size={24} />
            <div>
              <h3 className="font-bold text-white">Headquarters</h3>
              <p className="text-gray-400 text-sm">Cyber Defense Center, Silicon Valley</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Contact Form */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
        className="glass-panel-glow p-8 relative overflow-hidden"
      >
        {isSent && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="absolute inset-0 bg-cyber-dark/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-8"
          >
            <div className="w-16 h-16 bg-cyber-neonGreen/20 rounded-full flex items-center justify-center mb-4">
              <Send className="text-cyber-neonGreen" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-cyber-neonGreen mb-2">Message Transmitted</h3>
            <p className="text-gray-400">Our SOC team will review your inquiry shortly.</p>
          </motion.div>
        )}

        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><MessageSquare className="text-cyber-neonBlue" /> Send a Message</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1 uppercase">Identifier</label>
            <input 
              type="text" 
              required
              className="w-full bg-cyber-darker border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-cyber-neonBlue transition-colors"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1 uppercase">Return Address</label>
            <input 
              type="email" 
              required
              className="w-full bg-cyber-darker border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-cyber-neonBlue transition-colors"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1 uppercase">Encrypted Payload</label>
            <textarea 
              required
              rows={4}
              className="w-full bg-cyber-darker border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-cyber-neonBlue transition-colors resize-none"
              placeholder="How can we help you?"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            ></textarea>
          </div>
          
          <button 
            type="submit"
            className="w-full bg-cyber-neonBlue text-cyber-darker font-bold py-3 px-4 rounded-lg hover:bg-cyber-neonBlue/80 transition-colors flex items-center justify-center gap-2"
          >
            <Send size={18} />
            TRANSMIT
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default ContactPage;
