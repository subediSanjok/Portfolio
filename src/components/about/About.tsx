import React from 'react';
import { MapPin, Briefcase, Clock, GraduationCap } from 'lucide-react';
import { NexusLogo } from '../ui/Icons';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white text-slate-900 border-b border-slate-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: About Me */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-blue-600 font-bold text-sm tracking-wide uppercase flex items-center gap-1.5">
                <span className="w-5 h-0.5 bg-blue-600 inline-block"></span>
                About Me
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                I'm a passionate
                <br />
                React <span className="text-blue-600">Developer</span>
              </h2>
            </div>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              I bring over 4 years of hands-on experience building interactive 2D/3D data center models and cross-connect cable mapping tools, SCADA sensor interfaces, Microsoft Dynamics 365 Business Central (AL) ERP customizations, and PHP/WordPress websites. I hold a B.Sc. IT degree from Nagarjuna College of Information Technology, Tribhuvan University.
            </p>

            {/* Quick Badges Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700 shadow-xs">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                <span>Bhaktapur, Nepal</span>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700 shadow-xs">
                <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                <span>4+ Years Experience</span>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700 shadow-xs">
                <Clock className="w-3.5 h-3.5 text-blue-600" />
                <span>Mid-Level • Full-Time</span>
              </div>
            </div>
          </div>

          {/* Right Column: Current Role Highlight Card */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-all duration-300 space-y-5">
              <div className="flex items-start gap-4 sm:gap-5">
                {/* Company Logo Badge */}
                <div className="shrink-0">
                  <NexusLogo className="w-14 h-14" />
                </div>

                {/* Current Role Details */}
                <div className="space-y-1 flex-1">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                    Current Role
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                    NexusIM
                  </h3>
                  <p className="text-sm font-semibold text-blue-600">
                    Mid-Level React Developer
                  </p>
                  <p className="text-xs text-slate-500 font-medium">
                    Jan 2023 — Present • Kupondole, Lalitpur
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
                    Building interactive 2D/3D data center models, cross-connect cable mapping flows, SCADA UI screens, and WordPress websites.
                  </p>
                </div>
              </div>

              {/* Compact Education Footer Strip */}
              <div className="pt-4 border-t border-slate-100 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div className="text-xs leading-relaxed">
                  <span className="font-bold text-slate-900 block">
                    B.Sc. IT — Nagarjuna College of Information Technology
                  </span>
                  <span className="text-slate-500">
                    Tribhuvan University (TU), Nepal • May 2024
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
