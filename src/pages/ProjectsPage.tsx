import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import { PageRoute, ProjectCategory, ProjectItem } from '../types';
import { SafeImage } from '../components/SafeImage';

interface ProjectsPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectTopic: (topic: string) => void;
}

const FILTERS: ProjectCategory[] = [
  'Semua Proyek',
  'Website',
  'Edukasi',
  'AI & Data',
];

export function ProjectsPage({
  onNavigate,
  onSelectProject,
  onSelectTopic,
}: ProjectsPageProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('Semua Proyek');

  const filteredProjects =
    activeFilter === 'Semua Proyek'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterCategory === activeFilter);

  const featuredProject =
    activeFilter === 'Semua Proyek'
      ? PROJECTS.find((p) => p.featured)
      : undefined;

  const gridProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : filteredProjects;

  return (
    <div>
      {/* 1. Header + Filter Pills */}
      <section className="border-b border-[#EAEEF6] bg-white">
        <div className="mx-auto max-w-[1216px] px-5 pt-12 pb-10 sm:px-6 lg:px-8 lg:pt-16 xl:px-0">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#E4ECFF] px-3.5 py-1.5 text-[12px] font-bold text-[#001A53]">
                Portofolio &amp; Studi Kasus
              </span>
              <h1 className="mt-5 max-w-[660px] text-[36px] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-[46px] lg:text-[52px]">
                Karya Nyata &amp; Dampak Terukur untuk Mitra Kami
              </h1>
              <p className="mt-5 max-w-[580px] text-[16px] leading-[1.68] text-[#475569] sm:text-[17px]">
                Rekam jejak proyek pengembangan platform web, ekosistem edukasi
                digital, dan solusi analitik AI yang telah kami wujudkan.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-full px-5 py-2.5 text-[14px] font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#001A53] text-white'
                        : 'border border-[#DDE3F0] bg-[#EFF4FF] text-[#001A53] hover:bg-[#E4ECFF]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Card + Grid */}
      <section className="bg-[#F8F9FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-14 sm:px-6 lg:px-8 lg:py-20 xl:px-0">
          {featuredProject && (
            <div className="mb-10 overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white">
              <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <SafeImage
                    src={featuredProject.image}
                    alt={featuredProject.imageAlt}
                    className="h-full min-h-[280px] w-full rounded-none lg:min-h-[440px]"
                  />
                </div>
                <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-block rounded-full bg-[#FDC425] px-3.5 py-1 text-[12px] font-bold text-[#001A53]">
                        {featuredProject.badge}
                      </span>
                      <span className="text-[13px] font-semibold text-[#64748B]">
                        {featuredProject.categoryLabel}
                      </span>
                    </div>

                    <h2 className="mt-5 text-[26px] leading-[1.2] font-extrabold tracking-[-0.02em] text-[#0F172A] sm:text-[32px]">
                      {featuredProject.title}
                    </h2>
                    <p className="mt-4 text-[15px] leading-[1.7] text-[#475569]">
                      {featuredProject.summary}
                    </p>

                    {featuredProject.metrics && (
                      <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#EAEEF6] pt-6">
                        {featuredProject.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="text-[19px] font-extrabold text-[#001A53] tabular-nums">
                              {m.value}
                            </p>
                            <p className="mt-1 text-[12px] text-[#64748B]">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-8 border-t border-[#EAEEF6] pt-5">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectTopic('Implementasi AI & Otomasi Data');
                        onNavigate('contact');
                      }}
                      className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#001A53] transition-opacity hover:opacity-75"
                    >
                      <span>Konsultasikan Proyek Serupa</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2-Column Project Grid */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {gridProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-[22px] border border-[#E2E8F0] bg-white transition-colors hover:border-[#001A53]/30"
              >
                <SafeImage
                  src={project.image}
                  alt={project.imageAlt}
                  className="aspect-[592/290] w-full rounded-none"
                />
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <p className="text-[12px] font-bold tracking-[0.05em] text-[#001A53] uppercase">
                      {project.categoryLabel}
                    </p>
                    <h3 className="mt-2.5 text-[22px] leading-[1.25] font-extrabold text-[#0F172A]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.68] text-[#475569] sm:text-[15px]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#EAEEF6] pt-5">
                    <span className="text-[13px] font-medium text-[#64748B]">
                      {project.meta}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-[14px] font-bold whitespace-nowrap text-[#001A53] transition-opacity hover:opacity-75"
                    >
                      Detail
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
