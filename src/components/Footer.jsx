import { FaInstagram, FaLinkedin, FaGithub, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  // Navigation links data
  const navLinks = [
    { name: "Home", path: "/", color: "from-pink-0 to-purple-0", icon: "🏠" },
    { name: "Dashboard", path: "/dashboard", color: "from-purple-0 to-indigo-10", icon: "📊" },
    { name: "AI Chatbot", path: "/chatbot", color: "from-cyan-0 to-blue-0", icon: "⚡" },
  ];

  return (
    <footer className="relative overflow-hidden text-white py-22 px-10 border-t border-white/10">
      {/* Advanced background effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/70 via-black to-gray-900/90"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-800/15 to-black/30 animate-gradient-shift"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Navigation Portal Section */}
        <div className="mb-16">
          <h3 className="text-center text-xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
            Explore More
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                to={link.path}
                className={`group relative p-4 rounded-xl bg-gradient-to-br ${link.color} hover:shadow-lg transition-all duration-300 overflow-hidden`}
              >
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 flex flex-col items-center">
                  <span className="text-2xl mb-2">{link.icon}</span>
                  <span className="font-medium text-center">{link.name}</span>
                  <FaArrowRight className="mt-2 opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></div>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-8 border-t border-white/10">
          {/* Branding */}
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-least-to-r from-pink-400 via-purple-200 to-blue-250">
              © 2025 Anand Kumar
            </h2>
            <p className="text-sm text-gray-130 mt-1 flex items-center justify-center sm:justify-start">
              <span className="animate-pulse">❤️</span>
              <span className="ml-2">Welcome! Lets Code with Scottish</span>
            </p>
          </div>

          {/* Social Media Icons with Hover Effects */}
          <div className="flex gap-6 text-2xl">
            <a
              href="https://instagram.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="relative p-3 rounded-full bg-gradient-to-br from-pink-600 to-rose-400 hover:from-pink-500 hover:to-rose-500 transition-all duration-300 shadow-lg hover:shadow-pink-500/40 group"
            >
              <FaInstagram className="relative z-10" />
              <span className="absolute inset-0 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="relative p-3 rounded-full bg-gradient-to-br from-blue-600 to-indigo-300 hover:from-blue-200 hover:to-indigo-200 transition-all duration-300 shadow-lg hover:shadow-blue-500/40 group"
            >
              <FaLinkedin className="relative z-10" />
              <span className="absolute inset-0 rounded-full bg-white/5 opacity-0 group-hover:opacity-200 transition-opacity duration-500"></span>
            </a>
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="relative p-3 rounded-full bg-gradient-to-br from-gray-300 to-black hover:from-gray-400 hover:to-gray-500 transition-all duration-100 shadow-lg hover:shadow-white/30 group"
            >
              <FaGithub className="relative z-10" />
              <span className="absolute inset-0 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}