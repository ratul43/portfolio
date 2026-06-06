import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedinIn, FaEnvelope, FaPaperPlane, FaCheckCircle, FaSpinner } from 'react-icons/fa';
import SectionHeader from '../components/SectionHeader';
import { developerInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate backend email routing service
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1800);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden bg-grid-pattern border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <SectionHeader
          number="08. CONNECT"
          title="Initiate Contact"
          description="Have a problem that needs an engineering solution? Submit a prompt or connect directly via social coordinates."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mt-12 max-w-5xl mx-auto">
          
          {/* Information Block (Col span 5) */}
          <motion.div 
            className="lg:col-span-5 flex flex-col justify-between text-left p-6 md:p-8 glass-panel rounded-2xl border border-white/5 bg-gradient-to-b from-[#0b0622]/40 to-[#030014]/90"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h4 className="text-xl font-bold font-display text-white mb-4">Let's solve business problems.</h4>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                Whether you need to scale database configurations, design secure REST API modules, or roll out custom business panels, I'm ready to collaborate. Drop me a line!
              </p>

              <div className="space-y-4">
                <a 
                  href={`mailto:${developerInfo.email}`} 
                  className="flex items-center gap-3 text-xs md:text-sm text-slate-300 hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-accentCyan/30 text-accentCyan">
                    <FaEnvelope />
                  </div>
                  <span>{developerInfo.email}</span>
                </a>
              </div>
            </div>

            {/* Social channels */}
            <div className="mt-8 border-t border-white/5 pt-6">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-4">Verification Channels</span>
              <div className="flex gap-4">
                <a
                  href={developerInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-400 hover:text-white hover:border-accentPurple/40 transition-all duration-300"
                  aria-label="GitHub"
                >
                  <FaGithub className="text-lg" />
                </a>
                <a
                  href={developerInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-400 hover:text-white hover:border-accentCyan/40 transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn className="text-lg" />
                </a>
              </div>
            </div>

          </motion.div>

          {/* Form Block (Col span 7) */}
          <motion.div 
            className="lg:col-span-7 glass-panel p-6 md:p-8 rounded-2xl border border-white/5"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              
              {/* Name field */}
              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Khatim Musabbir"
                  className={`w-full px-4 py-3 bg-white/[0.02] border rounded-lg focus:outline-none focus:bg-white/[0.04] transition-all text-sm ${
                    errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-accentCyan/50'
                  }`}
                />
                {errors.name && <span className="text-xs text-red-400 font-mono mt-1 block">{errors.name}</span>}
              </div>

              {/* Email field */}
              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="contact@company.com"
                  className={`w-full px-4 py-3 bg-white/[0.02] border rounded-lg focus:outline-none focus:bg-white/[0.04] transition-all text-sm ${
                    errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-accentCyan/50'
                  }`}
                />
                {errors.email && <span className="text-xs text-red-400 font-mono mt-1 block">{errors.email}</span>}
              </div>

              {/* Subject field */}
              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Full Stack Platform Request"
                  className={`w-full px-4 py-3 bg-white/[0.02] border rounded-lg focus:outline-none focus:bg-white/[0.04] transition-all text-sm ${
                    errors.subject ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-accentCyan/50'
                  }`}
                />
                {errors.subject && <span className="text-xs text-red-400 font-mono mt-1 block">{errors.subject}</span>}
              </div>

              {/* Message field */}
              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Message Body</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Deconstruct your project specs..."
                  className={`w-full px-4 py-3 bg-white/[0.02] border rounded-lg focus:outline-none focus:bg-white/[0.04] transition-all text-sm resize-none ${
                    errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-accentCyan/50'
                  }`}
                />
                {errors.message && <span className="text-xs text-red-400 font-mono mt-1 block">{errors.message}</span>}
              </div>

              {/* Action and feedback states */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-gradient-to-r from-accentPurple to-accentCyan hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] text-white font-medium rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <FaSpinner className="animate-spin text-sm" />
                      <span>Encrypting & Routing...</span>
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="text-xs" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>

                {/* Form status notification */}
                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg flex items-center gap-2 text-xs font-mono"
                    >
                      <FaCheckCircle className="flex-shrink-0" />
                      <span>Message routed successfully. Expect a response inside 24 hours.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
