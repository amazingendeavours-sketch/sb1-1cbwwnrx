import { Mail, Phone, Send, Check, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { submitContactForm } from '../lib/supabase';

type ButtonState = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    message: '',
  });

  const [buttonState, setButtonState] = useState<ButtonState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    setButtonState('sending');

    try {
      await submitContactForm({
        name: formData.name,
        email: formData.email,
        company: formData.company || undefined,
        website: formData.website || undefined,
        message: formData.message,
      });

      setButtonState('success');
      setSuccessMessage('Thanks for reaching out. I\'ll get back to you shortly.');

      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          company: '',
          website: '',
          message: '',
        });
        setButtonState('idle');
        setSuccessMessage('');
      }, 4000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setButtonState('idle');
      setErrorMessage('Something went wrong. Please try again.');

      setTimeout(() => {
        setErrorMessage('');
      }, 4000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready to Automate Your Business?
          </h2>
          <p className="text-xl text-white/70">Let's talk about your next project.</p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-8">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-4">Quick Wins Strategy Call</h3>
              <p className="text-white/70 leading-relaxed mb-6">
                On this call, we'll:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  'Identify your biggest automation opportunities',
                  'Map out potential ROI and time savings',
                  'Discuss implementation timeline and approach',
                  'Determine if we\'re a good fit to work together',
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 mt-2"></div>
                    <span className="text-white/80">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-white/60 text-sm">
                No sales pitch. Just honest insights and actionable advice.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 group">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Email</h4>
                    <a href="mailto:mitchellhealy.solutions@outlook.com" className="text-white/70 hover:text-blue-400 transition-colors duration-300">
                      mitchellhealy.solutions@outlook.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 group">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Phone</h4>
                    <a href="tel:+61421857808" className="text-white/70 hover:text-purple-400 transition-colors duration-300">
                      +61 421 857 808
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/10">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <span className="text-white text-sm font-bold">AE</span>
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Amazing Endeavours</span>
          </div>
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Amazing Endeavours. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
