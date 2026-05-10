import { Link } from 'react-router-dom'
import { Layers, Github, Twitter, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Platform: [
      { label: 'Home', path: '/' },
      { label: 'All Systems', path: '/systems' },
      { label: 'Beginner Systems', path: '/systems?difficulty=beginner' },
      { label: 'Advanced Systems', path: '/systems?difficulty=advanced' },
    ],
    Topics: [
      { label: 'URL Shortener', path: '/systems/url-shortener' },
      { label: 'Food Delivery', path: '/systems/food-delivery' },
      { label: 'Chat Application', path: '/systems/chat-application' },
      { label: 'Video Streaming', path: '/systems/video-streaming' },
    ],
    Resources: [
      { label: 'System Design Guide', external: '#' },
      { label: 'Interview Prep', external: '#' },
      { label: 'Architecture Patterns', external: '#' },
      { label: 'Best Practices', external: '#' },
    ],
  }

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Mail, href: '#', label: 'Email' },
  ]

  return (
    <footer className="bg-surface-light dark:bg-surface-dark border-t border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-800 dark:text-slate-100">
                SystemDesignHub
              </span>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
              Master system design through real-world architectures. Learn scalable systems from industry experts.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">
              Platform
            </h3>
            <ul className="space-y-2">
              {footerLinks.Platform.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Topics Links */}
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">
              Topics
            </h3>
            <ul className="space-y-2">
              {footerLinks.Topics.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">
              Resources
            </h3>
            <ul className="space-y-2">
              {footerLinks.Resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.external}
                    className="text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            {currentYear} SystemDesignHub. Built with React & Tailwind.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary-500 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary-500 text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}