import React, { useState } from 'react';
import { ArrowRight, Mail, Phone, MapPin, Copy, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon, SendPlaneIcon } from '../ui/Icons';

interface FooterProps {
  onShowToast?: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onShowToast }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const email = 'sanjoksubedi70@gmail.com';
  const phone = '+977 9840029308';
  const phoneHref = 'tel:+9779840029308';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      onShowToast?.('success', 'Email Copied!', `${email} has been copied to your clipboard.`);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      onShowToast?.('info', 'Direct Email', email);
    }
  };

  return (
    <footer
      id="contact"
      className="bg-gradient-to-b from-[#070e1c] to-[#040812] text-white pt-16 pb-8 border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top CTA Banner */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-slate-800/80">
          {/* Left: Message & Icon */}
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-600/30">
              <SendPlaneIcon className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Let's Build Something Great
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm">
                Open to mid-level full-time roles, collaborations, and interesting engineering projects.
              </p>
            </div>
          </div>

          {/* Right: Social Icons & GitHub CTA */}
          <div className="flex flex-wrap items-center gap-5">
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/subediSanjok"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#0d172e] border border-slate-700/80 flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-500 hover:bg-slate-800 transition-all"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/sanjok-subedi-950776191/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#0d172e] border border-slate-700/80 flex items-center justify-center text-slate-300 hover:text-[#0a66c2] hover:border-[#0a66c2] hover:bg-slate-800 transition-all"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-6 bg-slate-700" />

            {/* Check out my work link */}
            <a
              href="https://github.com/subediSanjok"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-white font-medium text-xs sm:text-sm transition-colors group"
            >
              <span>Check out my work on GitHub</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-blue-400" />
            </a>
          </div>
        </div>

        {/* Direct Contact Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-8 border-b border-slate-800/80">
          {/* Email */}
          <div className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-[#0b1528]/80 border border-slate-800/90 hover:border-slate-700 transition-colors">
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-3 min-w-0 group"
            >
              <div className="w-9 h-9 rounded-lg bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-sky-400 shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 block">
                  Email
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-100 group-hover:text-sky-300 transition-colors truncate block">
                  {email}
                </span>
              </div>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="p-2 rounded-lg bg-slate-900/90 border border-slate-700/80 text-slate-300 hover:text-white hover:border-sky-400/60 transition-colors shrink-0 cursor-pointer"
              aria-label="Copy email address"
              title="Copy email"
            >
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Phone */}
          <a
            href={phoneHref}
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-[#0b1528]/80 border border-slate-800/90 hover:border-slate-700 transition-colors group"
          >
            <div className="w-9 h-9 rounded-lg bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-sky-400 shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 block">
                Phone
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-100 group-hover:text-sky-300 transition-colors">
                {phone}
              </span>
            </div>
          </a>

          {/* Location */}
          <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-[#0b1528]/80 border border-slate-800/90">
            <div className="w-9 h-9 rounded-lg bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-sky-400 shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 block">
                Location
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-100">
                Bhaktapur, Nepal
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 text-center">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Sanjok Subedi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
