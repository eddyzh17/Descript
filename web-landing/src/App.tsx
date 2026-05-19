import React from 'react';
import { motion } from 'framer-motion';
import { 
  Menu, 
  X, 
  BarChart3, 
  Zap, 
  Shield, 
  Globe,
  MessageSquare,
  Sparkles,
  Star,
  Download,
  Smartphone,
  Award,
  Users
} from 'lucide-react';
import logo from './assets/logo.png';

const APP_STORE_URL = "https://apps.apple.com/us/app/descript-ai-audio-summaries/id6757993264";

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center gap-3">
            <img src={logo} alt="Descript App Logo" className="h-10 w-10 rounded-xl shadow-lg shadow-blue-500/20" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700">
              Descript App
            </span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#features" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">How it Works</a>
            <a href="#testimonials" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Reviews</a>
            <a href="mailto:descriptappsupport@gmail.com" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Support</a>
            <a 
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all hover:shadow-lg hover:shadow-gray-900/20 active:scale-95 text-center"
            >
              Download App
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-500 hover:text-gray-900 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 left-0 w-full bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-xl"
        >
          <div className="px-4 pt-4 pb-8 space-y-4">
            <a href="#features" className="block px-3 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-xl hover:text-gray-900">Features</a>
            <a href="#how-it-works" className="block px-3 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-xl hover:text-gray-900">How it Works</a>
            <a href="#testimonials" className="block px-3 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-xl hover:text-gray-900">Reviews</a>
            <a href="mailto:descriptappsupport@gmail.com" className="block px-3 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-xl hover:text-gray-900">Support</a>
            <div className="pt-4">
              <a 
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-gray-900 text-white py-3 rounded-xl font-semibold shadow-lg shadow-gray-900/20 text-center"
              >
                Download App
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section aria-label="Hero" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1000px] overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-70 animate-blob"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] bg-pink-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-900/5 border border-gray-900/10 text-sm font-medium text-gray-600 mb-8 hover:bg-gray-900/10 transition-colors cursor-pointer">
              <Sparkles size={14} className="text-amber-500" />
              <span>#1 AI Productivity App 2026</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-8 leading-[1.1]">
              Turn conversations <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                into clarity.
              </span>
            </h1>
            
            <p className="text-xl text-gray-500 mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0">
              The award-winning iOS app that transforms your workflow with AI-powered transcriptions, instant summaries, and smart organization.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a 
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gray-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-all hover:shadow-xl hover:shadow-gray-900/20 active:scale-95 text-center"
              >
                <Download size={20} />
                Download on App Store
              </a>
              <div className="flex items-center gap-2 px-4">
                 <div className="flex -space-x-2">
                    {[1,2,3,4].map(i => (
                        <div key={i} className={`w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500`}>
                            <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full rounded-full" />
                        </div>
                    ))}
                 </div>
                 <div className="text-sm text-gray-500">
                    <span className="font-bold text-gray-900">4.9/5</span> from 10k+ reviews
                 </div>
              </div>
            </div>
          </motion.div>

          {/* Visual Content - App Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:h-[700px] flex items-center justify-center"
          >
             {/* Phone Frame Mockup */}
            <div className="relative w-[320px] h-[650px] bg-gray-900 rounded-[3rem] border-8 border-gray-900 shadow-2xl overflow-hidden">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-7 w-32 bg-gray-900 rounded-b-3xl z-20"></div>
                
                {/* Screen Content */}
                <div className="w-full h-full bg-white relative overflow-hidden flex flex-col">
                    {/* Status Bar Placeholder */}
                    <div className="h-12 w-full bg-white z-10"></div>
                    
                    {/* App Header */}
                    <div className="px-6 pb-4">
                        <p className="text-2xl font-bold text-gray-900" aria-hidden="true">My Notes</p>
                        <p className="text-sm text-gray-500" aria-hidden="true">Today, Jan 15</p>
                    </div>

                    {/* Cards */}
                    <div className="flex-1 px-4 space-y-4 overflow-hidden relative">
                        {/* Note Card 1 */}
                        <div className="bg-blue-50 p-4 rounded-2xl">
                            <div className="flex justify-between items-start mb-2">
                                <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><MessageSquare size={16}/></div>
                                <span className="text-xs text-blue-400 font-medium">Just now</span>
                            </div>
                            <h3 className="font-bold text-gray-900 mb-1">Project Kickoff</h3>
                            <p className="text-xs text-gray-500 leading-relaxed">Discussion about the new Q1 roadmap. Key deliverables include the new AI engine...</p>
                        </div>

                         {/* Note Card 2 */}
                         <div className="bg-purple-50 p-4 rounded-2xl">
                            <div className="flex justify-between items-start mb-2">
                                <div className="p-2 bg-purple-100 rounded-lg text-purple-600"><Zap size={16}/></div>
                                <span className="text-xs text-purple-400 font-medium">2h ago</span>
                            </div>
                            <h3 className="font-bold text-gray-900 mb-1">Lecture Notes: Physics</h3>
                            <p className="text-xs text-gray-500 leading-relaxed">Quantum mechanics introduction. The wave function collapse and Schrödinger's cat...</p>
                        </div>
                        
                        {/* Note Card 3 */}
                        <div className="bg-gray-50 p-4 rounded-2xl opacity-60">
                             <div className="flex justify-between items-start mb-2">
                                <div className="p-2 bg-gray-200 rounded-lg text-gray-600"><BarChart3 size={16}/></div>
                                <span className="text-xs text-gray-400 font-medium">Yesterday</span>
                            </div>
                            <h3 className="font-bold text-gray-900 mb-1">Marketing Strategy</h3>
                             <div className="h-2 w-3/4 bg-gray-200 rounded-full mb-1"></div>
                             <div className="h-2 w-1/2 bg-gray-200 rounded-full"></div>
                        </div>
                    </div>

                    {/* Recording Button */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-red-500 rounded-full shadow-lg shadow-red-500/30 flex items-center justify-center animate-pulse">
                        <div className="w-6 h-6 bg-white rounded-md"></div>
                    </div>
                </div>
            </div>
            
            {/* Background Glows for Phone */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[700px] bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
    const stats = [
        { label: "Downloads", value: "200k+", icon: <Download size={20} className="text-blue-500" /> },
        { label: "App Store Rating", value: "4.9", icon: <Star size={20} className="text-amber-500" /> },
        { label: "Active Users", value: "50k+", icon: <Users size={20} className="text-green-500" /> },
        { label: "Awards", value: "#1 Productivity", icon: <Award size={20} className="text-purple-500" /> },
    ];

    return (
        <section aria-label="Statistics" className="py-12 bg-white border-y border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col items-center text-center">
                            <div className="mb-2 p-3 bg-gray-50 rounded-full">{stat.icon}</div>
                            <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                            <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Features = () => {
  const features = [
    {
      icon: <Zap className="text-gray-900" size={24} />,
      title: "Actionable Intelligence",
      description: "Get instant summaries and action items from your meetings with our optimized AI engine."
    },
    {
      icon: <MessageSquare className="text-blue-600" size={24} />,
      title: "Unlimited Transcriptions",
      description: "Record meetings and get accurate transcripts instantly. Support for 125+ languages."
    },
    {
      icon: <BarChart3 className="text-indigo-600" size={24} />,
      title: "Smart Insights",
      description: "Track your productivity trends with detailed analytics and personalized recommendations."
    },
    {
      icon: <Shield className="text-emerald-600" size={24} />,
      title: "Secure & Private",
      description: "Your data is encrypted and safe. We prioritize your privacy above everything else."
    },
    {
      icon: <Globe className="text-orange-600" size={24} />,
      title: "Files & PDFs",
      description: "Upload documents directly. Chat with your PDFs to extract key summaries."
    },
    {
      icon: <Smartphone className="text-teal-600" size={24} />,
      title: "iOS Native",
      description: "Built specifically for iOS with support for Widgets, Siri Shortcuts, and Dynamic Island."
    }
  ];

  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Features</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">Everything you need in your pocket</h2>
          <p className="text-xl text-gray-500 leading-relaxed">Powerful features built for modern professionals, designed to save you hours every week.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 group"
            >
              <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Workflow</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">From chaos to clarity in seconds</h2>
                </div>

                <div className="relative">
                    {/* Connecting Line */}
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 hidden md:block z-0"></div>

                    <div className="grid md:grid-cols-3 gap-12 relative z-10">
                        {[
                            { step: "01", title: "Record", desc: "Tap once to start recording meetings, lectures, or ideas.", icon: <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse"></div> },
                            { step: "02", title: "Transcribe", desc: "Our AI converts speech to text with 99% accuracy in real-time.", icon: <MessageSquare size={20} className="text-blue-500" /> },
                            { step: "03", title: "Summarize", desc: "Get key takeaways, action items, and summaries instantly.", icon: <Sparkles size={20} className="text-amber-500" /> }
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col items-center text-center bg-white p-6">
                                <div className="w-16 h-16 rounded-2xl bg-white border-2 border-gray-100 shadow-lg flex items-center justify-center mb-6 text-xl font-bold text-gray-900 relative">
                                    {item.icon}
                                    <div className="absolute -top-3 -right-3 bg-gray-900 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                                        {item.step}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                                <p className="text-gray-500">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

const Testimonials = () => {
    const reviews = [
        {
            name: "Sarah Jenkins",
            role: "Product Manager",
            content: "This app has completely changed how I manage meetings. The summaries are spot on, and I save hours of note-taking every week.",
            rating: 5,
            image: "https://i.pravatar.cc/100?img=1"
        },
        {
            name: "David Chen",
            role: "Medical Student",
            content: "Essential for med school. I record all my lectures and the AI pulls out exactly what I need to study. Best productivity investment.",
            rating: 5,
            image: "https://i.pravatar.cc/100?img=3"
        },
        {
            name: "Emily Rodriguez",
            role: "Journalist",
            content: "The accuracy of the transcription is mind-blowing, even with background noise. It's my go-to tool for interviews.",
            rating: 5,
            image: "https://i.pravatar.cc/100?img=5"
        }
    ];

    return (
        <section id="testimonials" className="py-24 bg-gray-50">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                     <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Testimonials</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Loved by 200,000+ users</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((review, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
                        >
                            <div className="flex gap-1 text-amber-400 mb-6">
                                {[...Array(review.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                            </div>
                            <p className="text-gray-600 mb-8 leading-relaxed">"{review.content}"</p>
                            <div className="flex items-center gap-4">
                                <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full" />
                                <div>
                                    <h4 className="font-bold text-gray-900">{review.name}</h4>
                                    <p className="text-sm text-gray-500">{review.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
             </div>
        </section>
    );
};

const CTA = () => {
    return (
        <section aria-label="Call to action" className="py-24 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-gray-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    {/* Background Blobs */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                        <div className="absolute top-[-50%] left-[-20%] w-[80%] h-[80%] bg-blue-600/30 rounded-full blur-[100px]"></div>
                        <div className="absolute bottom-[-50%] right-[-20%] w-[80%] h-[80%] bg-purple-600/30 rounded-full blur-[100px]"></div>
                    </div>

                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to upgrade your workflow?</h2>
                        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Join thousands of professionals and students achieving more with Descript App.</p>
                        
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                            <a 
                              href={APP_STORE_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center gap-3 bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl hover:scale-105 text-center"
                            >
                                <Download size={24} />
                                Download on App Store
                            </a>
                        </div>
                        <p className="mt-8 text-sm text-gray-400">Requires iOS 16.0 or later.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="space-y-4">
             <div className="flex items-center gap-2">
                <img src={logo} alt="Descript App Logo" className="h-8 w-8 rounded-lg" />
                <span className="text-lg font-bold text-gray-900">
                  Descript App
                </span>
             </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-md">
              Empowering students and professionals with next-gen AI tools for better learning and productivity.
            </p>
          </div>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="/privacy-policy.html" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
            <a href="mailto:descriptappsupport@gmail.com" className="hover:text-blue-600 transition-colors">Support</a>
          </div>
        </div>
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">© 2026 Descript App. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
