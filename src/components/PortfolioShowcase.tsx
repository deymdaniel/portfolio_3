"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Lenis from "lenis";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { Project, ProjectImage } from "@/data/projects";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface ShowcaseVideoProps {
  media: ProjectImage;
  isHero: boolean;
}

function ShowcaseVideo({ media, isHero }: ShowcaseVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasTriggeredLoadRef = useRef(isHero);
  const [shouldLoad, setShouldLoad] = useState(isHero);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = (reduce: boolean) => {
      setPrefersReducedMotion(reduce);
      const video = videoRef.current;
      if (!video) return;
      if (reduce) {
        video.removeAttribute("autoplay");
        video.pause();
      }
    };

    syncMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => syncMotion(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Preload non-hero videos well before they enter the viewport (without competing with the hero)
  useEffect(() => {
    if (isHero || shouldLoad) return;
    const container = containerRef.current;
    if (!container) return;

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );

    preloadObserver.observe(container);
    return () => preloadObserver.disconnect();
  }, [isHero, shouldLoad]);

  // Trigger <video> load when non-hero <source> tags mount, or reveal immediately if already buffered
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    if (!hasTriggeredLoadRef.current) {
      hasTriggeredLoadRef.current = true;
      video.load();
    }

    if (video.readyState >= 2) {
      setIsVideoReady(true);
    }
  }, [shouldLoad]);

  // Play when near/in viewport, pause when scrolled away
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    const playbackObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!prefersReducedMotion) {
              void video.play().catch(() => {});
            }
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: "200px 0px" }
    );

    playbackObserver.observe(video);
    return () => playbackObserver.disconnect();
  }, [shouldLoad, prefersReducedMotion]);

  if (!media.src) return null;

  const markReady = () => {
    setIsVideoReady(true);
  };

  const showVideo = isVideoReady || prefersReducedMotion;

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{
        aspectRatio: media.aspectRatio,
        backgroundColor: media.placeholderColor,
      }}
    >
      {media.poster && (
        <Image
          src={media.poster}
          alt={media.alt}
          width={media.width}
          height={media.height}
          quality={90}
          preload={isHero}
          fetchPriority={isHero ? "high" : undefined}
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="block w-full h-full object-cover"
          aria-hidden={showVideo}
        />
      )}
      <video
        ref={videoRef}
        aria-label={media.alt}
        width={media.width}
        height={media.height}
        poster={media.poster}
        autoPlay={!prefersReducedMotion}
        loop
        muted
        playsInline
        controls={prefersReducedMotion}
        preload={shouldLoad ? "auto" : "none"}
        onLoadedData={markReady}
        onCanPlay={markReady}
        onPlaying={markReady}
        className={`absolute inset-0 block w-full h-full object-cover transition-opacity duration-200 ${
          showVideo ? "opacity-100" : "opacity-0"
        }`}
      >
        {shouldLoad && (
          <>
            <source src={media.src} type="video/webm" />
            {media.mp4Src && <source src={media.mp4Src} type="video/mp4" />}
          </>
        )}
      </video>
    </div>
  );
}

interface PortfolioShowcaseProps {
  projects: Project[];
}

export function PortfolioShowcase({ projects }: PortfolioShowcaseProps) {
  const [activeProjectId, setActiveProjectId] = useState<string>(
    () => projects[0]?.id ?? ""
  );
  const [mobileDetailsOpen, setMobileDetailsOpen] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotionRef = useRef(false);
  const isProgrammaticScrollRef = useRef(false);
  const programmaticUnlockTimerRef = useRef<number | null>(null);
  const projectElementsRef = useRef<Map<string, HTMLElement>>(new Map());

  const activeProject = useMemo(
    () =>
      projects.find((project) => project.id === activeProjectId) ?? projects[0],
    [projects, activeProjectId]
  );

  const registerProjectRef = useCallback(
    (projectId: string) => (node: HTMLElement | null) => {
      if (node) {
        projectElementsRef.current.set(projectId, node);
      } else {
        projectElementsRef.current.delete(projectId);
      }
    },
    []
  );

  const syncActiveFromScroll = useCallback(() => {
    if (isProgrammaticScrollRef.current || projects.length === 0) return;

    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    if (scrollY <= 8) {
      const firstId = projects[0].id;
      setActiveProjectId((prev) => (prev === firstId ? prev : firstId));
      return;
    }

    if (scrollY + viewportHeight >= docHeight - 4) {
      const lastId = projects[projects.length - 1].id;
      setActiveProjectId((prev) => (prev === lastId ? prev : lastId));
      return;
    }

    const readingLine = Math.min(viewportHeight * 0.25, 180);
    let matchedId = projects[0].id;

    for (const project of projects) {
      const el = projectElementsRef.current.get(project.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= readingLine) {
        matchedId = project.id;
      } else {
        break;
      }
    }

    setActiveProjectId((prev) => (prev === matchedId ? prev : matchedId));
  }, [projects]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mediaQuery.matches;

    let activeLenis: Lenis | null = null;

    const setupScrollEngine = (reduceMotion: boolean) => {
      reducedMotionRef.current = reduceMotion;

      if (activeLenis) {
        activeLenis.destroy();
        activeLenis = null;
        lenisRef.current = null;
      }

      if (!reduceMotion) {
        activeLenis = new Lenis({
          autoRaf: true,
          lerp: 0.09,
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.15,
        });
        lenisRef.current = activeLenis;
        activeLenis.on("scroll", syncActiveFromScroll);
      }
    };

    setupScrollEngine(mediaQuery.matches);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      setupScrollEngine(event.matches);
    };

    const releaseProgrammaticLock = () => {
      if (!isProgrammaticScrollRef.current) return;
      isProgrammaticScrollRef.current = false;
      if (programmaticUnlockTimerRef.current !== null) {
        window.clearTimeout(programmaticUnlockTimerRef.current);
        programmaticUnlockTimerRef.current = null;
      }
    };

    const handleNativeScroll = () => {
      if (!lenisRef.current) {
        syncActiveFromScroll();
      }
    };

    mediaQuery.addEventListener("change", handleMotionChange);
    window.addEventListener("scroll", handleNativeScroll, { passive: true });
    window.addEventListener("resize", syncActiveFromScroll, { passive: true });
    window.addEventListener("wheel", releaseProgrammaticLock, { passive: true });
    window.addEventListener("touchstart", releaseProgrammaticLock, {
      passive: true,
    });
    window.addEventListener("keydown", releaseProgrammaticLock);

    // Sync initial hash or current scroll position after first paint
    const initialSyncRaf = window.requestAnimationFrame(() => {
      const hash = window.location.hash;
      if (hash.startsWith("#project-")) {
        const targetId = hash.slice("#project-".length);
        const targetEl = projectElementsRef.current.get(targetId);
        const targetProject = projects.find((p) => p.id === targetId);
        if (targetEl && targetProject) {
          const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
          const offset = isDesktop ? -8 : -56;
          const top =
            targetEl.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
          setActiveProjectId(targetProject.id);
          return;
        }
      }
      syncActiveFromScroll();
    });

    return () => {
      window.cancelAnimationFrame(initialSyncRaf);
      mediaQuery.removeEventListener("change", handleMotionChange);
      window.removeEventListener("scroll", handleNativeScroll);
      window.removeEventListener("resize", syncActiveFromScroll);
      window.removeEventListener("wheel", releaseProgrammaticLock);
      window.removeEventListener("touchstart", releaseProgrammaticLock);
      window.removeEventListener("keydown", releaseProgrammaticLock);

      if (programmaticUnlockTimerRef.current !== null) {
        window.clearTimeout(programmaticUnlockTimerRef.current);
      }

      if (activeLenis) {
        activeLenis.destroy();
        lenisRef.current = null;
      }
    };
  }, [projects, syncActiveFromScroll]);

  const handleProjectSelect = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, project: Project) => {
      event.preventDefault();

      const targetEl = projectElementsRef.current.get(project.id);
      if (!targetEl) return;

      setActiveProjectId(project.id);
      setMobileDetailsOpen(false);

      if (programmaticUnlockTimerRef.current !== null) {
        window.clearTimeout(programmaticUnlockTimerRef.current);
        programmaticUnlockTimerRef.current = null;
      }

      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      const offset = isDesktop ? -8 : -56;
      const distance = Math.abs(targetEl.getBoundingClientRect().top + offset);

      window.history.replaceState(null, "", `#project-${project.id}`);

      if (distance < 2) {
        isProgrammaticScrollRef.current = false;
        return;
      }

      isProgrammaticScrollRef.current = true;

      if (lenisRef.current && !reducedMotionRef.current) {
        lenisRef.current.scrollTo(targetEl, {
          offset,
          duration: 1.15,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          onComplete: () => {
            isProgrammaticScrollRef.current = false;
            syncActiveFromScroll();
          },
        });

        programmaticUnlockTimerRef.current = window.setTimeout(() => {
          isProgrammaticScrollRef.current = false;
          syncActiveFromScroll();
        }, 1350);
      } else {
        const top =
          targetEl.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
        isProgrammaticScrollRef.current = false;
      }
    },
    [syncActiveFromScroll]
  );

  if (!activeProject) {
    return null;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-grid flex-1 items-start">
        {/* Columns 1–3: Static identity, contact header & bio below viewport center */}
        <header className="col-span-12 lg:col-start-1 lg:col-span-3 lg:row-start-1 lg:sticky lg:top-[8px] lg:h-[calc(100dvh-16px)] lg:self-start flex flex-col items-start max-w-full">
          <h1>Daniel Biacan III</h1>
          <address className="not-italic flex flex-col items-start max-w-full">
            <a
              href="mailto:danielbiacaniii@gmail.com"
              className="break-all sm:break-normal transition-opacity duration-200 hover:opacity-60 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              danielbiacaniii@gmail.com
            </a>
          </address>
          <a
            href="https://github.com/deymdaniel"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-opacity duration-200 hover:opacity-60 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/danielbiacan/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-opacity duration-200 hover:opacity-60 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            LinkedIn
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-opacity duration-200 hover:opacity-60 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            CV
          </a>
          <p className="mt-3 lg:mt-0 lg:absolute lg:top-1/2 lg:left-0 lg:right-0 lg:indent-[4em] text-pretty">
            Computer Science student based in Manila, Philippines, focused on
            product design and development. I build mobile and web apps, from
            interface design to working software. Open to work and
            collaborations.
          </p>
        </header>

        {/* Mobile / Tablet sticky project bar (< lg) */}
        <div className="lg:hidden col-span-12 sticky top-0 z-20 mt-4 bg-background/95 py-2 backdrop-blur-xs border-y border-foreground/10">
          <div className="flex items-center justify-between gap-3">
            <nav
              aria-label="Projects"
              className="flex-1 min-w-0 overflow-x-auto no-scrollbar"
            >
              <ul className="flex items-center gap-3">
                {projects.map((project) => {
                  const isActive = project.id === activeProject.id;
                  return (
                    <li key={project.id} className="shrink-0">
                      <a
                        href={`#project-${project.id}`}
                        aria-current={isActive ? "location" : undefined}
                        onClick={(e) => handleProjectSelect(e, project)}
                        className={`inline-flex min-h-[32px] items-center transition-opacity duration-300 ease-out focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground ${
                          isActive
                            ? "opacity-100"
                            : "opacity-60 hover:opacity-100"
                        }`}
                      >
                        {project.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center shrink-0">
              <button
                type="button"
                aria-expanded={mobileDetailsOpen}
                aria-controls="mobile-project-details"
                onClick={() => setMobileDetailsOpen((open) => !open)}
                className="inline-flex min-h-[32px] items-center px-1.5 transition-opacity duration-200 hover:opacity-60 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                {mobileDetailsOpen ? "Close" : "Info"}
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {mobileDetailsOpen && (
              <motion.div
                id="mobile-project-details"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                className="overflow-hidden"
              >
                <div className="pt-3 pb-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span>{activeProject.name}</span>
                    <span>
                      {activeProject.year} — {activeProject.techStack}
                    </span>
                  </div>
                  <p className="mt-1.5 text-pretty">
                    {activeProject.description}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Columns 5–12: Each project pairs its sticky details (cols 5–7) with its image strip (cols 8–12) */}
        <main
          id="project-strip"
          className="col-span-12 lg:col-start-5 lg:col-span-8 lg:row-start-1 flex flex-col gap-[8px]"
        >
          {projects.map((project, projectIndex) => (
            <section
              key={project.id}
              id={`project-${project.id}`}
              ref={registerProjectRef(project.id)}
              tabIndex={-1}
              aria-label={project.name}
              className="flex flex-col gap-0 outline-none lg:grid lg:grid-cols-8 lg:gap-[8px] lg:items-start"
            >
              {/* Columns 5–7: Sticky until this project ends, then pushed up by the next project */}
              <aside
                aria-label={`${project.name} details`}
                className="hidden lg:block lg:col-span-3 lg:sticky lg:top-[8px] lg:self-start lg:pb-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h2>{project.name}</h2>
                  <span className="text-foreground/50 tabular-nums shrink-0">
                    {project.year}
                  </span>
                </div>
                <p className="text-foreground/50">{project.techStack}</p>
                <p className="mt-[1.2em] text-pretty">
                  {project.description}
                </p>
              </aside>

              {/* Columns 8–12: Continuous scrollable strip of uncropped, full-width project images */}
              <div className="flex flex-col gap-[8px] lg:col-span-5">
                {project.images.map((image, imageIndex) => {
                  const isFirstProject = projectIndex === 0;
                  const isHeroMedia = isFirstProject && imageIndex === 0;
                  const isPriorityImage =
                    isFirstProject &&
                    image.kind === "image" &&
                    imageIndex === 0;

                  return (
                    <figure key={image.id} className="m-0 p-0 block w-full">
                      {image.kind === "video" ? (
                        <ShowcaseVideo media={image} isHero={isHeroMedia} />
                      ) : (
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={image.width}
                          height={image.height}
                          quality={90}
                          preload={isPriorityImage}
                          fetchPriority={isPriorityImage ? "high" : undefined}
                          sizes="(min-width: 1024px) 42vw, 100vw"
                          className="block w-full h-auto"
                          style={{
                            aspectRatio: image.aspectRatio,
                            backgroundColor: image.placeholderColor,
                          }}
                        />
                      )}
                    </figure>
                  );
                })}
              </div>
            </section>
          ))}
        </main>
      </div>

      <footer className="mt-4 lg:mt-0 lg:fixed lg:bottom-[8px] lg:left-[8px] text-foreground/50">
        © 2026 Daniel Biacan III
      </footer>
    </MotionConfig>
  );
}
