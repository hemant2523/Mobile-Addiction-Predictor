import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Smartphone, 
  BarChart2, 
  Settings, 
  Clock, 
  Activity, 
  Moon, 
  Gamepad2, 
  Share2, 
  AlertCircle,
  CheckCircle2,
  TrendingDown
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const API_BASE_URL = 'http://localhost:8000';

function App() {
  const [formData, setFormData] = useState({
    screen_time: 5,
    unlock_count: 50,
    social_media: 2,
    gaming_time: 1,
    sleep_duration: 7
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: parseFloat(value) });
  };

  const getPrediction = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/predict`, formData);
      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to connect to backend. Make sure the FastAPI server is running.");
    } finally {
      setLoading(false);
    }
  };

  const chartData = [
    { name: 'Screen', value: formData.screen_time, color: '#6366f1' },
    { name: 'Social', value: formData.social_media, color: '#ec4899' },
    { name: 'Gaming', value: formData.gaming_time, color: '#f59e0b' },
    { name: 'Sleep', value: formData.sleep_duration, color: '#22c55e' },
  ];

  return (
    <div className="container">
      <header className="hero animate-fade-in text-center mb-10">
        <div className="flex justify-center items-center gap-3 mb-4">
          <Smartphone size={40} className="text-indigo-400" />
          <h1 id="hero-title">DIGITAL DETOX</h1>
        </div>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Advanced AI-powered platform for digital wellness. 
          Understand your digital footprint and reclaim your focus.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Input Section */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="glass p-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <Settings className="text-indigo-400" />
            <h2 className="text-xl font-bold">Behavior Analysis</h2>
          </div>

          <form onSubmit={getPrediction}>
            <div className="space-y-6">
              {[
                { label: 'Screen Time (Hours/Day)', id: 'screen_time', icon: <Clock size={16}/>, min: 0, max: 12, step: 0.5 },
                { label: 'Unlocks (Per Day)', id: 'unlock_count', icon: <Activity size={16}/>, min: 0, max: 500, step: 1 },
                { label: 'Social Media (Hours)', id: 'social_media', icon: <Share2 size={16}/>, min: 0, max: 12, step: 0.5 },
                { label: 'Gaming Time (Hours)', id: 'gaming_time', icon: <Gamepad2 size={16}/>, min: 0, max: 12, step: 0.5 },
                { label: 'Sleep Duration (Hours)', id: 'sleep_duration', icon: <Moon size={16}/>, min: 0, max: 12, step: 0.5 },
              ].map((field) => (
                <div key={field.id} className="input-group">
                  <div className="flex justify-between items-center mb-2">
                    <label className="input-label flex items-center gap-2">
                      {field.icon} {field.label}
                    </label>
                    <span className="text-indigo-400 font-mono text-sm">{formData[field.id]}</span>
                  </div>
                  <input 
                    type="range"
                    name={field.id}
                    min={field.min}
                    max={field.max}
                    step={field.step}
                    value={formData[field.id]}
                    onChange={handleInputChange}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    id={field.id}
                  />
                </div>
              ))}

              <button 
                type="submit" 
                disabled={loading}
                className="glow-btn w-full mt-4 flex items-center justify-center gap-2"
                id="predict-btn"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>Analyze Patterns <Activity size={18} /></>
                )}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Results / Status Section */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex flex-col gap-6"
        >
          {/* Insights Chart */}
          <div className="glass p-6 flex-1">
            <div className="flex items-center gap-2 mb-6">
              <BarChart2 className="text-pink-400" />
              <h2 className="text-xl font-bold">Usage Metrics</h2>
            </div>
            <div style={{ height: '250px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {result ? (
              <motion.div 
                key="result"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="glass p-6 border-l-4 overflow-hidden relative"
                style={{ 
                  borderLeftColor: result.prediction === 'HIGH' ? '#ef4444' : result.prediction === 'MODERATE' ? '#f59e0b' : '#22c55e',
                  background: result.prediction === 'HIGH' ? 'rgba(239, 68, 68, 0.05)' : 'rgba(30, 41, 59, 0.7)'
                }}
              >
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <div>
                    <span className={`result-badge ${result.prediction.toLowerCase()}`}>
                      {result.prediction} RISK
                    </span>
                    <h3 className="text-3xl font-bold mt-3">Score: {result.score}/100</h3>
                  </div>
                  <div className="text-right bg-white/5 p-3 rounded-xl border border-white/10">
                    <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Confidence</p>
                    <p className="text-indigo-400 font-mono font-bold text-xl">{result.confidence}%</p>
                  </div>
                </div>

                <div className="mb-6 relative z-10">
                  <div className="flex justify-between text-sm mb-2 font-medium">
                    <span className="text-gray-300">Addiction Intensity</span>
                    <span className="text-indigo-300">{result.score}%</span>
                  </div>
                  <div className="w-full bg-gray-800 h-4 rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${result.score}%` }}
                      className={`h-full ${result.prediction === 'HIGH' ? 'bg-red-500' : result.prediction === 'MODERATE' ? 'bg-amber-500' : 'bg-green-500'}`}
                      style={{ boxShadow: '0 0 15px currentColor' }}
                    ></motion.div>
                  </div>
                </div>

                <div className="relative z-10">
                  <h4 className="flex items-center gap-2 font-semibold mb-3 text-indigo-100">
                    <TrendingDown size={18} className="text-indigo-400"/> Recommendations
                  </h4>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-300 leading-relaxed">
                        <CheckCircle2 size={14} className="mt-1 text-indigo-400 flex-shrink-0" />
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {result.prediction === 'HIGH' && (
                  <div className="absolute -bottom-4 -right-4 opacity-10 text-red-500 pointer-events-none">
                    <AlertCircle size={160} strokeWidth={1} />
                  </div>
                )}
              </motion.div>
            ) : error ? (
              <motion.div 
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass p-6 border-l-4 border-red-500 flex items-center gap-4"
              >
                <AlertCircle className="text-red-500" />
                <p className="text-red-200">{error}</p>
              </motion.div>
            ) : (
              <motion.div 
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass p-8 flex flex-col items-center justify-center text-center border-dashed border-2 border-gray-700"
              >
                <div className="p-4 bg-indigo-500/10 rounded-full mb-4">
                  <Activity size={32} className="text-indigo-400 animate-pulse" />
                </div>
                <h3 className="font-semibold text-gray-300">Ready for Prediction</h3>
                <p className="text-gray-500 text-sm mt-2">Adjust the sliders and click analyze to see your results.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

    </div>
  );
}

export default App;
