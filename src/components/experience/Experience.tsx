import React from 'react';
import { Briefcase, Calendar, MapPin, GraduationCap } from 'lucide-react';
import { experienceData, educationData } from '../../data/experience';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-20 bg-[#f8fafc] text-slate-900 border-b border-slate-100 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <span className="text-blue-600 font-bold text-sm tracking-wide uppercase flex items-center gap-1.5">
              <span className="w-5 h-0.5 bg-blue-600 inline-block"></span>
              Work Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Professional Journey
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/90 text-xs font-semibold text-slate-700 shadow-xs w-fit">
            <Briefcase className="w-3.5 h-3.5 text-blue-600" />
            <span>Aug 2021 — Present • 4+ Years</span>
          </div>
        </div>

        {/* Work Experience Timeline */}
        <div className="relative space-y-6 before:hidden md:before:block before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-200 mb-16">
          {experienceData.map((exp, index) => (
            <div key={exp.id} className="relative md:pl-14">
              {/* Timeline Node */}
              <div
                className={`hidden md:flex absolute left-0 top-7 w-10 h-10 rounded-full border-2 items-center justify-center shadow-xs ${
                  index === 0
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white border-slate-300 text-blue-600'
                }`}
              >
                <Briefcase className="w-4 h-4" />
              </div>

              <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 shadow-xs hover:shadow-md transition-all duration-300">
                {/* Role & Company Header */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-slate-100">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                        {exp.role}
                      </h3>
                      {index === 0 && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-blue-600">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200/80">
                      <Calendar className="w-3.5 h-3.5 text-blue-600" />
                      <span>{exp.period}</span>
                      {exp.duration && (
                        <span className="text-slate-400">({exp.duration})</span>
                      )}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200/80">
                      <MapPin className="w-3.5 h-3.5 text-blue-600" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm text-slate-600 leading-relaxed pt-4">
                  {exp.description}
                </p>

                {/* Responsibilities */}
                <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-slate-700">
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-2" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Technology Pills */}
                <div className="flex flex-wrap gap-2 pt-5 mt-5 border-t border-slate-100">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold tracking-tight border border-blue-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Education Subsection */}
        <div className="space-y-6">
          <div className="space-y-1.5">
            <span className="text-blue-600 font-bold text-sm tracking-wide uppercase flex items-center gap-1.5">
              <span className="w-5 h-0.5 bg-blue-600 inline-block"></span>
              Education
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Academic Background
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {educationData.map((edu, idx) => (
              <div
                key={edu.id}
                className={`bg-white rounded-2xl p-6 border shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-4 ${
                  idx === 0 ? 'border-blue-200 ring-1 ring-blue-100' : 'border-slate-200/90'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        idx === 0
                          ? 'bg-blue-600 text-white'
                          : 'bg-blue-50 text-blue-600 border border-blue-100'
                      }`}
                    >
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200/80 text-[11px] font-semibold text-slate-600">
                      {edu.period}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 block">
                      {edu.level}
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      {edu.degree}
                    </h4>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-0.5">
                  <p className="font-semibold text-slate-800">{edu.institution}</p>
                  <p className="text-slate-500">{edu.board}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
