import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Activity, ShieldAlert, ShieldCheck, AlertTriangle, Database, Globe, Crosshair } from 'lucide-react';
import axios from 'axios';

const COLORS = ['#39ff14', '#ffea00', '#ff003c'];

const SocDashboardPage = () => {
  const [stats, setStats] = useState({
    total_scans: 0,
    safe_urls: 0,
    suspicious_urls: 0,
    phishing_urls: 0
  });
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fake live feed
  const [liveAttacks, setLiveAttacks] = useState([
    { id: 1, ip: '192.168.1.104', target: 'Login Portal', type: 'SQLi', time: 'Just now' },
    { id: 2, ip: '45.33.22.11', target: 'API Endpoint', type: 'DDoS', time: '2 min ago' },
    { id: 3, ip: '10.0.0.5', target: 'Admin Panel', type: 'Brute Force', time: '5 min ago' },
  ]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsRes = await axios.get('http://localhost:8000/stats');
        const historyRes = await axios.get('http://localhost:8000/history');
        setStats(statsRes.data);
        setHistory(historyRes.data.history || []);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
        // Fallback data for showcase if backend is not running
        setStats({
          total_scans: 12458,
          safe_urls: 8432,
          suspicious_urls: 2150,
          phishing_urls: 1876
        });
        setLoading(false);
      }
    };
    fetchData();

    // Simulate live attack feed updates
    const interval = setInterval(() => {
      const types = ['SQLi', 'XSS', 'DDoS', 'Brute Force', 'Malware Drop'];
      const targets = ['Auth Service', 'Database', 'API Gateway', 'Web Server'];
      const newAttack = {
        id: Date.now(),
        ip: `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`,
        target: targets[Math.floor(Math.random() * targets.length)],
        type: types[Math.floor(Math.random() * types.length)],
        time: 'Just now'
      };
      setLiveAttacks(prev => [newAttack, ...prev.slice(0, 4)]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const pieData = [
    { name: 'Safe', value: stats.safe_urls },
    { name: 'Suspicious', value: stats.suspicious_urls },
    { name: 'Phishing', value: stats.phishing_urls },
  ];

  const lineData = [
    { name: 'Mon', scans: 400 },
    { name: 'Tue', scans: 300 },
    { name: 'Wed', scans: 550 },
    { name: 'Thu', scans: 450 },
    { name: 'Fri', scans: 700 },
    { name: 'Sat', scans: 650 },
    { name: 'Sun', scans: 800 },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-end mb-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-3xl font-bold font-mono">SOC <span className="text-cyber-neonBlue">Dashboard</span></h1>
          <p className="text-gray-400 text-sm mt-1">Real-time Threat Intelligence Center</p>
        </div>
        <div className="flex items-center gap-2 text-cyber-neonGreen text-sm font-mono bg-cyber-neonGreen/10 px-3 py-1 rounded border border-cyber-neonGreen/30">
          <span className="w-2 h-2 rounded-full bg-cyber-neonGreen animate-ping"></span>
          SYSTEM ONLINE
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { title: 'Total Scans', value: stats.total_scans, icon: <Activity />, color: 'text-cyber-neonBlue' },
          { title: 'Safe URLs', value: stats.safe_urls, icon: <ShieldCheck />, color: 'text-cyber-neonGreen' },
          { title: 'Suspicious', value: stats.suspicious_urls, icon: <AlertTriangle />, color: 'text-cyber-neonYellow' },
          { title: 'Phishing', value: stats.phishing_urls, icon: <ShieldAlert />, color: 'text-cyber-neonRed' }
        ].map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel p-5 flex items-center justify-between"
          >
            <div>
              <p className="text-gray-400 text-xs font-mono mb-1">{stat.title}</p>
              <h3 className={`text-2xl font-bold ${stat.color}`}>{stat.value.toLocaleString()}</h3>
            </div>
            <div className={`p-3 rounded-lg bg-white/5 border border-white/10 ${stat.color}`}>
              {stat.icon}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="glass-panel p-5 h-80"
          >
            <h3 className="text-sm font-mono text-gray-400 mb-4 flex items-center gap-2"><Database size={16}/> SCAN ACTIVITY (7 DAYS)</h3>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={{ backgroundColor: '#101018', borderColor: '#00f0ff' }} />
                <Line type="monotone" dataKey="scans" stroke="#00f0ff" strokeWidth={2} dot={{ fill: '#00f0ff', r: 4 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="glass-panel p-5 h-64"
            >
              <h3 className="text-sm font-mono text-gray-400 mb-2 flex items-center gap-2"><PieChart size={16}/> THREAT DISTRIBUTION</h3>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#101018', borderColor: '#333' }} />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              className="glass-panel p-5 h-64 overflow-hidden"
            >
              <h3 className="text-sm font-mono text-cyber-neonRed mb-4 flex items-center gap-2"><Crosshair size={16}/> LIVE ATTACK FEED</h3>
              <div className="space-y-3">
                {liveAttacks.map((attack) => (
                  <motion.div 
                    key={attack.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="text-xs font-mono flex justify-between items-center border-l-2 border-cyber-neonRed pl-2 bg-cyber-neonRed/5 py-1"
                  >
                    <div>
                      <span className="text-cyber-neonRed font-bold">[{attack.type}]</span>
                      <span className="text-gray-300 ml-2">{attack.ip}</span>
                      <div className="text-gray-500 mt-1">Target: {attack.target}</div>
                    </div>
                    <span className="text-gray-600">{attack.time}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Recent Scans */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="glass-panel p-5 lg:col-span-1 h-full flex flex-col"
        >
          <h3 className="text-sm font-mono text-cyber-neonBlue mb-4 flex items-center gap-2"><Globe size={16}/> RECENT SCANS</h3>
          <div className="flex-grow overflow-y-auto space-y-4 pr-2 custom-scrollbar">
            {history.length > 0 ? history.map((scan, idx) => (
              <div key={idx} className="bg-cyber-darker p-3 rounded border border-white/5">
                <div className="flex justify-between items-center mb-2">
                  <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${
                    scan.prediction === 'Phishing' ? 'bg-cyber-neonRed/20 text-cyber-neonRed border border-cyber-neonRed/30' :
                    scan.prediction === 'Suspicious' ? 'bg-cyber-neonYellow/20 text-cyber-neonYellow border border-cyber-neonYellow/30' :
                    'bg-cyber-neonGreen/20 text-cyber-neonGreen border border-cyber-neonGreen/30'
                  }`}>
                    {scan.prediction}
                  </span>
                  <span className="text-xs text-gray-500">{new Date(scan.timestamp).toLocaleTimeString()}</span>
                </div>
                <p className="text-sm text-gray-300 truncate font-mono">{scan.url}</p>
                <div className="mt-2 text-xs text-gray-500 flex justify-between">
                  <span>Confidence: {scan.confidence}%</span>
                  <span>Risk: {scan.risk_level}</span>
                </div>
              </div>
            )) : (
              <div className="text-center text-gray-500 text-sm py-10">No recent scans available.</div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SocDashboardPage;
