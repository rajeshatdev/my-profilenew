import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { PROJECTS, PROJECT_FILTERS } from '../data/portfolio';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All Projects');

  const filteredProjects =
    activeFilter === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterCategories.includes(activeFilter));

  return (
    <section id="projects" className="py-20 sm:py-28 border-b border-[#263449] bg-[#0A0F18]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="font-mono text-[11px] tracking-[0.18em] text-[#55D6BE] uppercase mb-3">
            Engineering Showcase
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#F4F7FB]">
            Selected Works
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#9AA9BA]">
            Engineering intelligent solutions through software, AI and automation.
          </p>
        </div>

        {/* Working Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#55D6BE] text-[#0A0F18] font-semibold'
                    : 'bg-[#111B29] text-[#9AA9BA] border border-[#263449] hover:border-[#55D6BE]/50 hover:text-[#F4F7FB]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Varied Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {filteredProjects.map((project, idx) => {
            const isLead = idx === 0 && activeFilter === 'All Projects';
            return (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className={`group rounded-2xl bg-[#131F30] border border-[#263449] hover:border-[#55D6BE]/60 transition-all overflow-hidden flex flex-col ${
                  isLead ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Visual Preview Panel with Subtle Hover Zoom */}
                <div
                  className={`relative bg-[#111B29] overflow-hidden p-6 sm:p-8 flex flex-col justify-between ${
                    isLead
                      ? 'lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#263449] min-h-[240px]'
                      : 'border-b border-[#263449] h-52'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full bg-[#55D6BE]/10 blur-2xl group-hover:scale-125 transition-transform duration-500"
                  />

                  <div className="relative flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#55D6BE]">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>PROJECT {project.number}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-[#0A0F18] text-[#9AA9BA] border border-[#263449]">
                      {project.status}
                    </span>
                  </div>

                  {/* Mini Workflow / Architecture Preview */}
                  <div className="relative my-4 p-3.5 rounded-xl bg-[#0A0F18]/90 border border-[#263449] group-hover:scale-[1.02] transition-transform duration-300">
                    <p className="font-mono text-[10px] text-[#55D6BE] uppercase tracking-wider mb-1.5">
                      {project.category.split('|')[0].trim()}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F7FB] group-hover:text-[#55D6BE] transition-colors">
                      {project.name}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div
                  className={`p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5 ${
                    isLead ? 'lg:col-span-7' : ''
                  }`}
                >
                  <div>
                    <p className="text-sm font-medium text-[#F4F7FB] mb-2">
                      {project.title}
                    </p>
                    <p className="text-sm text-[#9AA9BA] leading-relaxed">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#0A0F18] text-[#9AA9BA] border border-[#263449]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#263449] flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#55D6BE] hover:underline"
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>

                    <div className="flex items-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-[#9AA9BA] hover:text-[#F4F7FB]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} GitHub`}
                          className="inline-flex items-center gap-1 text-xs font-mono text-[#9AA9BA] hover:text-[#F4F7FB]"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
