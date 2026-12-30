import React, { useEffect } from 'react';
import { Phone, X } from 'lucide-react';
import { siteConfig, type BlogPost, type ProjectRecord } from '../config/siteConfig';

interface ProjectModalProps {
  project: ProjectRecord | null;
  onClose: () => void;
  onBookViewing: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onBookViewing,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white text-[#111111] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 w-full sm:h-72">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#111111] backdrop-blur-xs transition-transform hover:scale-105"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="project-modal-title" className="text-3xl font-light tracking-tight uppercase">
              {project.name}
            </h2>
            <span className="font-mono-util text-[10px] uppercase text-[#6e6e73]">
              {project.location} · {project.status}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#4b5563]">
            {project.architecturalNote}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-black/10 py-4 sm:grid-cols-4">
            {project.conceptualSpecs.map((spec) => (
              <div key={spec.label}>
                <dt className="font-mono-util text-[9px] uppercase text-[#6e6e73]">
                  {spec.label}
                </dt>
                <dd className="mt-1 font-mono-util text-[11px] uppercase text-[#111111]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono-util text-[9.5px] uppercase text-[#6e6e73]">
              WOA STUDIO ARCHITECTURES · PORTFOLIO
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookViewing();
              }}
              className="rounded-full bg-[#111111] px-6 py-2.5 font-mono-util text-[10px] uppercase text-white transition-colors hover:bg-[#146C43]"
            >
              BOOK A CONSULTATION →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface BlogModalProps {
  post: BlogPost | null;
  onClose: () => void;
  onBookConsultation: () => void;
}

export const BlogModal: React.FC<BlogModalProps> = ({
  post,
  onClose,
  onBookConsultation,
}) => {
  useEffect(() => {
    if (!post) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white text-[#111111] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 w-full sm:h-72">
          <img
            src={post.image}
            alt={post.imageAlt}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-sm transition-transform hover:scale-105"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 font-mono-util text-[10px] uppercase text-[#146C43]">
            <span>{post.category}</span>
            <span className="text-[#9ca3af]">·</span>
            <span className="text-[#6e6e73]">{post.readTime}</span>
          </div>

          <h2 id="blog-modal-title" className="mt-3 text-2xl font-light leading-tight tracking-tight sm:text-4xl">
            {post.title}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#4b5563] sm:text-base">
            {post.excerpt}
          </p>

          <div className="mt-8 space-y-6 border-t border-black/10 pt-6">
            {post.sections.map((sec) => (
              <div key={sec.heading}>
                <h3 className="text-lg font-medium text-[#111111]">{sec.heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">{sec.body}</p>
              </div>
            ))}
          </div>

          {post.colorPairs && (
            <div className="mt-8 border-t border-black/10 pt-6">
              <h3 className="font-mono-util mb-4 text-xs uppercase text-[#111111]">
                THE 10 ARCHITECT-CURATED BEDROOM PALETTES
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {post.colorPairs.map((pair) => (
                  <div
                    key={pair.name}
                    className="flex items-start gap-3.5 rounded-2xl border border-black/10 bg-[#fafafa] p-3.5"
                  >
                    <div className="flex shrink-0 flex-col gap-1">
                      <span
                        className="h-7 w-10 rounded-md border border-black/10"
                        style={{ backgroundColor: pair.wallHex }}
                        title={`Wall: ${pair.wallName} (${pair.wallHex})`}
                      />
                      <span
                        className="h-4 w-10 rounded-md border border-black/10"
                        style={{ backgroundColor: pair.ceilingHex }}
                        title={`Ceiling: ${pair.ceilingName} (${pair.ceilingHex})`}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[#111111]">{pair.name}</div>
                      <div className="font-mono-util mt-0.5 text-[9.5px] uppercase text-[#6e6e73]">
                        WALL: {pair.wallName} · CEILING: {pair.ceilingName}
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-[#4b5563]">
                        {pair.mood}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6">
            <div className="font-mono-util text-[9.5px] uppercase text-[#6e6e73]">
              WRITTEN BY {siteConfig.brand.fullName}
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookConsultation();
              }}
              className="rounded-full bg-[#111111] px-6 py-2.5 font-mono-util text-[10px] uppercase text-white transition-colors hover:bg-[#146C43]"
            >
              DISCUSS YOUR INTERIOR →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface SignInModalProps {
  open: boolean;
  onClose: () => void;
}

export const SignInModal: React.FC<SignInModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white p-6 text-[#111111] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <img
            src={siteConfig.brand.logoPath}
            alt="WoA Studio Architectures"
            className="h-9 w-auto object-contain"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close consultation dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2 id="consult-modal-title" className="mt-5 text-2xl font-light uppercase">
          WOA STUDIO DESK
        </h2>

        <p className="font-mono-util mt-3 text-[10.5px] leading-[1.65] uppercase text-[#6e6e73]">
          {siteConfig.footer.visit.join(', ')}
        </p>

        <a
          href="tel:+917012795966"
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-[#111111]/30 py-3 font-mono-util text-[11px] uppercase text-[#111111] transition-colors hover:bg-[#f4f4f4]"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>CALL +91 7012795966</span>
        </a>

        <button
          type="button"
          onClick={() => {
            onClose();
            document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="mt-3 w-full rounded-full bg-[#111111] py-3 font-mono-util text-[10.5px] uppercase text-white transition-colors hover:bg-[#146C43]"
        >
          OPEN CONSULTATION FORM →
        </button>
      </div>
    </div>
  );
};
