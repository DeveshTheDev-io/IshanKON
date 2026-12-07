import { useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Compass, Layers, Menu, X } from 'lucide-react';
import { ArchitecturalSceneArtwork } from './components/ArchitecturalSceneCard';
import { ConsultationSection } from './components/ConsultationSection';
import { IshanKonMonogram } from './components/IshanKonMonogram';
import { ProjectDossierModal } from './components/ProjectDossierModal';
import { ProjectEstimator } from './components/ProjectEstimator';
import { VillaStudio3D } from './components/VillaStudio3D';
import {
  ArchitecturalProject,
  CLIENT_TESTIMONIALS,
  MATERIAL_PALETTE,
  PORTFOLIO_PROJECTS,
  PROCESS_PHASES,
  ProjectCategory,
  STUDIO_CONTACT,
  STUDIO_METRICS,
} from './data/studioData';

const CATEGORY_TABS: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'All Projects' },
  { id: 'villas', label: 'Turnkey Villas' },
  { id: 'residences', label: 'Luxury Residences' },
  { id: 'commercial', label: 'Commercial Suites' },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(0);
  const [activeMaterialId, setActiveMaterialId] = useState<string>(MATERIAL_PALETTE[0].id);
  const [selectedProject, setSelectedProject] = useState<ArchitecturalProject | null>(null);
  const [attachedBrief, setAttachedBrief] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const filteredProjects =
    activeCategory === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  const activePhase = PROCESS_PHASES[activePhaseIndex];
  const activeMaterial =
    MATERIAL_PALETTE.find((m) => m.id === activeMaterialId) ?? MATERIAL_PALETTE[0];

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestSimilar = (project: ArchitecturalProject) => {
    setSelectedProject(null);
    setAttachedBrief(
      `Reference Concept: ${project.title} (${project.categoryLabel}, ~${project.areaSqFt.toLocaleString('en-IN')} sq.ft)`
    );
    scrollToSection('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF7F2] text-[#171411]">
        {/* Top Bar Contract: 3 Zones Separated by gap-8 */}
        <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 border-b border-[#E5DDD0]">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#studio"
              className="inline-flex items-center gap-2.5 text-lg font-display font-semibold tracking-tight text-[#171411] whitespace-nowrap shrink-0"
            >
              <IshanKonMonogram className="w-8 h-8 shrink-0" />
              <span>IshanKon Interiors</span>
            </a>

            {/* Zone 2: 5 Clean Single-Line Nav Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4C4339]"
            >
              <a
                href="#studio"
                className="hover:text-[#171411] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                3D Studio
              </a>
              <a
                href="#capabilities"
                className="hover:text-[#171411] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Capabilities
              </a>
              <a
                href="#portfolio"
                className="hover:text-[#171411] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Portfolio
              </a>
              <a
                href="#estimator"
                className="hover:text-[#171411] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Estimator
              </a>
              <a
                href="#contact"
                className="hover:text-[#171411] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Contact
              </a>
            </nav>

            {/* Zone 3: 1 Primary Action */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#171411] px-4 py-2 text-xs font-semibold text-[#FAF7F2] hover:bg-[#2E2720] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Consultation
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="md:hidden p-2 rounded-lg border border-[#DDD4C4] text-[#171411] cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-[#E5DDD0] bg-[#FAF7F2] px-5 py-4 space-y-3">
              <div className="flex flex-col gap-2 text-sm font-medium text-[#2C2620]">
                <a href="#studio" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                  3D Studio
                </a>
                <a href="#capabilities" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                  Capabilities
                </a>
                <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                  Portfolio
                </a>
                <a href="#estimator" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                  Estimator
                </a>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                  Contact
                </a>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="w-full rounded-lg bg-[#171411] px-4 py-2.5 text-xs font-semibold text-[#FAF7F2]"
              >
                Book Consultation
              </button>
            </div>
          )}
        </header>

        <main>
          {/* Hero & Live 3D Architectural Villa Atelier */}
          <section id="studio" className="mx-auto max-w-[1360px] px-5 sm:px-8 pt-10 pb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Editorial Statement */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center gap-2 text-xs font-medium text-[#6B6155]">
                  <span>Principal Architect: {STUDIO_CONTACT.principal}</span>
                  <span aria-hidden="true">·</span>
                  <span>Turnkey Architecture & Interiors</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.55rem] font-semibold leading-[1.06] tracking-tight text-[#171411] text-balance">
                  Designing Spaces, Defining Experiences.
                </h1>

                <p className="text-base leading-relaxed text-[#4C4339] max-w-xl">
                  From cantilevered glass villas and warm Burma teak louvers to intimate stone-and-brass salons, IshanKon Interiors unites timeless Indian architectural warmth with real-time 3D spatial engineering.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#171411] px-6 py-3 text-sm font-semibold text-[#FAF7F2] hover:bg-[#2F2821] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Book Private Consultation</span>
                    <ArrowRight className="w-4 h-4 text-[#E6BA66]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('estimator')}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-[#8E5F15] hover:text-[#171411] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Estimate Your Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Subtle Studio Heritage Reference */}
                <div className="pt-4 border-t border-[#E5DDD0] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#6B6155]">
                  <span>Interactive 3D BIM Walkthroughs</span>
                  <span aria-hidden="true">·</span>
                  <span>Factory-Finish Joinery</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-[#171411]">
                    {STUDIO_CONTACT.formattedPhones[0]}
                  </span>
                </div>
              </div>

              {/* Right 3D Architectural Viewport */}
              <div className="lg:col-span-7">
                <VillaStudio3D />
              </div>
            </div>

            {/* Full-Width 4-Column Studio Metrics Strip */}
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 border-y border-[#E5DDD0] py-6">
              {STUDIO_METRICS.map((metric) => (
                <div key={metric.label} className="px-2">
                  <div className="font-display text-3xl sm:text-4xl font-semibold tabular-nums text-[#171411]">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-[#5B5247]">{metric.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* 01. Capabilities & Architectural Process */}
          <section id="capabilities" className="mx-auto max-w-[1360px] px-5 sm:px-8 py-16">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-xs font-mono tracking-wider text-[#8E5F15]">01. STUDIO CAPABILITIES</p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#171411] text-balance">
                    From Concept Massing to Turnkey Handover
                  </h2>
                </div>
                <p className="text-sm text-[#5B5247] max-w-md">
                  Every square foot is planned with laser measurement, physical material proofing, and single-point site execution.
                </p>
              </div>

              {/* Asymmetric Bento Capabilities Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="md:col-span-2 rounded-2xl bg-[#F2EDE4] border border-[#E0D6C6] p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-display text-2xl font-semibold text-[#171411]">
                        01. Turnkey Villas & Cantilevered Architecture
                      </h3>
                      <Compass className="w-5 h-5 text-[#9B6B1D] shrink-0" aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#4C4339] max-w-2xl">
                      Full architectural planning, facade louvers, cantilevered terraces, reflecting water courts, and seamless interior integration engineered for Indian climate orientation and timeless structural clarity.
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E0D6C6] flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#6B6155]">
                    <span>Sun-Path & Thermal Louver Design</span>
                    <span aria-hidden="true">·</span>
                    <span>Structural Glazing & Facade Cladding</span>
                    <span aria-hidden="true">·</span>
                    <span>Courtyard Landscape</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#171411] text-[#FAF7F2] p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-display text-2xl font-semibold">
                        02. Real-Time 3D BIM & Lighting Simulation
                      </h3>
                      <Layers className="w-5 h-5 text-[#E6BA66] shrink-0" aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#C8BCA9]">
                      Inspect golden-hour daylight angles, custom brass pendants, and stone veining inside interactive 3D models before site civil work begins.
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#2D251C] text-xs font-mono text-[#E6BA66]">
                    Zero Guesswork Before Execution
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F2EDE4] border border-[#E0D6C6] p-7">
                  <h3 className="font-display text-2xl font-semibold text-[#171411]">
                    03. Bespoke Millwork & Heritage Brass
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4C4339]">
                    Factory-finished fluted walnut wardrobes, travertine dining monoliths, and custom-turned brass lanterns crafted to millimeter tolerances.
                  </p>
                </div>

                <div className="md:col-span-2 rounded-2xl bg-[#F2EDE4] border border-[#E0D6C6] p-7">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#171411]">
                        04. Four-Phase Execution Methodology
                      </h3>
                      <p className="text-xs text-[#6B6155] mt-0.5">
                        Select a phase to inspect studio deliverables and timelines
                      </p>
                    </div>
                    <div className="flex items-center gap-1 bg-[#FAF7F2] p-1 rounded-lg border border-[#DDD4C4]">
                      {PROCESS_PHASES.map((phase, idx) => (
                        <button
                          key={phase.step}
                          type="button"
                          onClick={() => setActivePhaseIndex(idx)}
                          className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                            activePhaseIndex === idx
                              ? 'bg-[#171411] text-[#FAF7F2]'
                              : 'text-[#5B5247] hover:text-[#171411]'
                          }`}
                        >
                          Phase {phase.step}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start pt-2 border-t border-[#E0D6C6]">
                    <div className="md:col-span-7">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#8E5F15]">
                        <span>{activePhase.duration}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activePhase.deliverable}</span>
                      </div>
                      <h4 className="mt-1.5 text-base font-semibold text-[#171411]">
                        {activePhase.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#4C4339]">
                        {activePhase.description}
                      </p>
                    </div>
                    <ul className="md:col-span-5 space-y-2 text-xs text-[#2C2620]">
                      {activePhase.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#B5812D] shrink-0" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Material Atelier Band */}
          <section className="mx-auto max-w-[1360px] px-5 sm:px-8 pb-16">
            <div className="rounded-2xl bg-[#171411] text-[#FAF7F2] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-mono tracking-wider text-[#E6BA66]">CURATED MATERIAL LIBRARY</p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-balance">
                  Tactile Natural Stone, Quarter-Sawn Timber & Patina Brass
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#C8BCA9]">
                  Every IshanKon interior ages gracefully. Select a signature studio material below to inspect origin, surface finish, and architectural application.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {MATERIAL_PALETTE.map((mat) => {
                    const active = mat.id === activeMaterialId;
                    return (
                      <button
                        key={mat.id}
                        type="button"
                        onClick={() => setActiveMaterialId(mat.id)}
                        className={`p-3 rounded-xl text-left transition-colors cursor-pointer border ${
                          active
                            ? 'bg-[#261F18] border-[#C8923A]'
                            : 'bg-[#1F1A15] border-[#2E261E] hover:border-[#524538]'
                        }`}
                      >
                        <div
                          className="h-12 w-full rounded-lg border border-white/10"
                          style={{
                            background: `linear-gradient(135deg, ${mat.swatchHex} 0%, ${mat.secondaryHex} 100%)`,
                          }}
                        />
                        <div className="mt-2.5 text-xs font-semibold text-[#FAF7F2] truncate">
                          {mat.name}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl bg-[#211B15] border border-[#322920] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-[#FAF7F2]">{activeMaterial.name}</div>
                    <div className="mt-0.5 text-xs text-[#C8BCA9]">
                      {activeMaterial.origin} · {activeMaterial.finish}
                    </div>
                  </div>
                  <div className="text-xs font-mono text-[#E6BA66]">
                    Used in: {activeMaterial.application}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 02. Curated Portfolio & Spatial Transformation */}
          <section id="portfolio" className="mx-auto max-w-[1360px] px-5 sm:px-8 py-16 border-t border-[#E5DDD0]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-mono tracking-wider text-[#8E5F15]">02. SELECTED COMMISSIONS</p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#171411] text-balance">
                  Architectural Portfolio & Case Dossiers
                </h2>
              </div>

              {/* Segmented Filter Control */}
              <div
                role="tablist"
                aria-label="Filter portfolio projects by category"
                className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EFE9DF] border border-[#DFD5C5]"
              >
                {CATEGORY_TABS.map((tab) => {
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#171411] text-[#FAF7F2]'
                          : 'text-[#5B5247] hover:text-[#171411]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="portfolio-grid">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group rounded-2xl bg-[#F2EDE4] border border-[#E0D6C6] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#18130E]">
                      <ArchitecturalSceneArtwork
                        project={project}
                        mode="after"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B6155]">
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {project.areaSqFt.toLocaleString('en-IN')} sq.ft
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#171411]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4C4339] line-clamp-3">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-[#E4DBCC] flex items-center justify-between gap-4">
                    <span className="text-xs font-mono tabular-nums text-[#6B6155]">
                      Delivered in {project.durationWeeks} weeks
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171411] hover:text-[#8E5F15] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Open Dossier & Before/After</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 03. Interactive Turnkey Project Estimator */}
          <section id="estimator" className="mx-auto max-w-[1360px] px-5 sm:px-8 py-16 border-t border-[#E5DDD0]">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-mono tracking-wider text-[#8E5F15]">03. TRANSPARENT INVESTMENT PLANNER</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#171411] text-balance">
                Interactive Turnkey Project Estimator
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4C4339]">
                Configure your property type, built-up area, and specification tier to generate an instant phase-by-phase investment breakdown and delivery timeline.
              </p>
            </div>

            <ProjectEstimator
              onAttachEstimate={(summary) => {
                setAttachedBrief(summary);
                scrollToSection('contact');
              }}
            />
          </section>

          {/* 04. Principal Designer & Attributable Client Outcomes */}
          <section className="mx-auto max-w-[1360px] px-5 sm:px-8 py-16 border-t border-[#E5DDD0]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-mono tracking-wider text-[#8E5F15]">04. PRINCIPAL & CLIENT TRUST</p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#171411] text-balance">
                  Crafted Under Personal Direction of {STUDIO_CONTACT.principal}
                </h2>
              </div>
              <div className="lg:col-span-7 text-sm leading-relaxed text-[#4C4339] space-y-3">
                <p>
                  Founded by {STUDIO_CONTACT.principal}, IshanKon Interiors bridges high-modernist architectural proportions—clean cantilevers, floor-to-ceiling glazing, and quiet timber geometry—with the warmth of Indian hospitality and bespoke craftsmanship.
                </p>
                <p>
                  Unlike volume design agencies that hand clients off to junior coordinators, every villa, penthouse, and flagship office receives direct principal oversight from initial 3D spatial modeling through final luminaire calibration.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CLIENT_TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="rounded-2xl bg-[#F2EDE4] border border-[#E0D6C6] p-6 flex flex-col justify-between"
                >
                  <p className="text-sm leading-relaxed text-[#2C2620]">
                    “{item.beforeChangeOutcome}”
                  </p>
                  <footer className="mt-5 pt-4 border-t border-[#E0D6C6]">
                    <div className="text-sm font-semibold text-[#171411]">{item.name}</div>
                    <div className="mt-0.5 text-xs text-[#6B6155]">
                      {item.role} · {item.organization}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>

          {/* 05. Private Studio Consultation & Booking */}
          <section id="contact" className="mx-auto max-w-[1360px] px-5 sm:px-8 py-16 border-t border-[#E5DDD0]">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-mono tracking-wider text-[#8E5F15]">05. COMMISSION YOUR SPACE</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#171411] text-balance">
                Begin Your Architectural Journey
              </h2>
            </div>

            <ConsultationSection attachedSummary={attachedBrief} />
          </section>
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-[#E5DDD0] bg-[#F2EDE4]">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <IshanKonMonogram className="w-8 h-8 shrink-0" />
              <div>
                <div className="font-display text-lg font-semibold text-[#171411]">
                  {STUDIO_CONTACT.brandName}
                </div>
                <div className="text-xs text-[#6B6155]">{STUDIO_CONTACT.tagline}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-[#4C4339]">
              <a href="#studio" className="hover:text-[#171411]">
                3D Studio
              </a>
              <a href="#capabilities" className="hover:text-[#171411]">
                Capabilities
              </a>
              <a href="#portfolio" className="hover:text-[#171411]">
                Portfolio
              </a>
              <a href="#estimator" className="hover:text-[#171411]">
                Estimator
              </a>
              <a href="#contact" className="hover:text-[#171411]">
                Contact
              </a>
            </div>

            <div className="text-xs text-[#5B5247] font-mono tabular-nums">
              {STUDIO_CONTACT.principal} · {STUDIO_CONTACT.formattedPhones.join(' / ')}
            </div>
          </div>
        </footer>

        {/* Interactive Case Study Dossier Modal */}
        <ProjectDossierModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onRequestSimilar={handleRequestSimilar}
        />
      </div>
    </MotionConfig>
  );
}
