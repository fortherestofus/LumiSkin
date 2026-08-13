import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Droplets,
  FlaskConical,
  Instagram,
  Leaf,
  Menu,
  Recycle,
  ShoppingBag,
  Sparkles,
  Twitter,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ *
 * Data
 * ------------------------------------------------------------------ */

const HERO_PRODUCTS = [
  {
    name: "Aurora Petal",
    price: "$24",
    desc: "Soft Lavender & Silk",
    pos: { x: "56%", y: "24%" },
    image: "/assets/images/hero_product_aurora_petal_1772751530768.png",
  },
  {
    name: "Jade Mist",
    price: "$22",
    desc: "Cooling Aloe & Matcha",
    pos: { x: "6%", y: "58%" },
    image: "/assets/images/hero_product_jade_mist.png",
  },
  {
    name: "Peach Quartz",
    price: "$26",
    desc: "Warm Citrus & Clay",
    pos: { x: "54%", y: "52%" },
    image: "/assets/images/hero_product_peach_quartz.jpg",
  },
];

const COLLECTION = [
  {
    name: "Aurora Petal",
    price: 24,
    notes: "Lavender · Silk · Cornflower",
    tint: "bg-pastel-lavender/40",
    image: "/assets/images/collection_aurora_petal.jpg",
    tag: "Bestseller",
  },
  {
    name: "Jade Mist",
    price: 22,
    notes: "Matcha · Aloe Vera · Vetiver",
    tint: "bg-pastel-sage/40",
    image: "/assets/images/collection_jade_mist.jpg",
  },
  {
    name: "Peach Quartz",
    price: 26,
    notes: "Blood Orange · Kaolin Clay",
    tint: "bg-pastel-peach/40",
    image: "/assets/images/collection_peach_quartz.jpg",
  },
  {
    name: "Obsidian Ash",
    price: 28,
    notes: "Binchotan Charcoal · Cedar",
    tint: "bg-pastel-obsidian/10",
    image: "/assets/images/collection_obsidian_ash.jpg",
    tag: "New",
  },
  {
    name: "Sea Salt Halo",
    price: 24,
    notes: "Atlantic Kelp · Mineral Salt",
    tint: "bg-pastel-aloe/40",
    image: "/assets/images/collection_sea_salt_halo.jpg",
  },
  {
    name: "Amber Veil",
    price: 25,
    notes: "Raw Honey · Colloidal Oat",
    tint: "bg-pastel-amber/50",
    image: "/assets/images/collection_amber_veil.jpg",
  },
];

const NAV_LINKS = [
  { label: "Collection", href: "#collection" },
  { label: "Philosophy", href: "#about" },
  { label: "The Ritual", href: "#protocol" },
  { label: "Boutique", href: "#contact" },
];

/* ------------------------------------------------------------------ *
 * Hooks
 * ------------------------------------------------------------------ */

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
};

/** Fades `[data-reveal]` children up as the section scrolls into view. */
const useReveal = (scopeRef, { stagger = 0.08 } = {}) => {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const targets = scope.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    if (reduced) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger,
        scrollTrigger: { trigger: scope, start: "top 78%" },
      });
    }, scopeRef);

    return () => ctx.revert();
  }, [scopeRef, reduced, stagger]);
};

/* ------------------------------------------------------------------ *
 * Navigation
 * ------------------------------------------------------------------ */

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // The bar floats over whatever is beneath it, so flip to a dark-glass
    // variant while the obsidian Philosophy section is under the pill.
    const NAV_BAND = 110;
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const dark = document.querySelector("#about");
      if (!dark) return;
      const rect = dark.getBoundingClientRect();
      setOnDark(rect.top <= NAV_BAND && rect.bottom >= 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <nav
        className={`fixed left-1/2 top-5 z-50 flex w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 items-center justify-between gap-8 rounded-full px-6 py-3 transition-all duration-500 ease-editorial md:top-8 md:px-8 md:py-4 ${
          onDark ? "glass-island-dark" : "glass-island"
        } ${scrolled ? "shadow-xl" : "shadow-lg"}`}
      >
        <a
          href="#top"
          className="font-display text-xl tracking-tight md:text-2xl"
          aria-label="LumiSkin — home"
        >
          LumiSkin
        </a>

        <div className="hidden items-center gap-8 text-[13px] font-medium opacity-70 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-underline transition-opacity hover:opacity-100"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            className={`rounded-full p-2 transition-colors ${
              onDark ? "hover:bg-white/10" : "hover:bg-black/5"
            }`}
            aria-label="Open bag"
          >
            <ShoppingBag size={19} />
          </button>
          <a
            href="#collection"
            className={`hidden rounded-full px-6 py-2 text-xs font-semibold uppercase tracking-widest transition-all hover:scale-105 sm:inline-block ${
              onDark
                ? "bg-pastel-ivory text-pastel-obsidian"
                : "bg-pastel-obsidian text-white"
            }`}
          >
            Shop
          </a>
          <button
            className={`rounded-full p-2 transition-colors md:hidden ${
              onDark ? "hover:bg-white/10" : "hover:bg-black/5"
            }`}
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        className={`fixed inset-0 z-[60] bg-pastel-ivory/95 backdrop-blur-2xl transition-all duration-500 ease-editorial md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <span className="font-display text-2xl">LumiSkin</span>
          <button
            onClick={() => setOpen(false)}
            className="rounded-full p-2 transition-colors hover:bg-black/5"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <div className="flex flex-col gap-2 px-6 pt-8">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-black/5 py-5 font-display text-4xl transition-transform duration-500 ease-editorial"
              style={{
                transform: open ? "translateY(0)" : "translateY(14px)",
                transitionDelay: `${80 + i * 55}ms`,
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#collection"
            onClick={() => setOpen(false)}
            className="mt-10 rounded-full bg-pastel-obsidian py-4 text-center text-xs font-semibold uppercase tracking-[0.25em] text-white"
          >
            Shop the Collection
          </a>
        </div>
      </div>
    </>
  );
};

/* ------------------------------------------------------------------ *
 * Hero
 * ------------------------------------------------------------------ */

const HERO_SEGMENT_MS = 8000;
const HERO_REVEAL_MS = 3200;

const ProductCard = ({ product, show }) => (
  <div
    style={{ "--px": product.pos.x, "--py": product.pos.y }}
    className={`glass-island absolute bottom-24 left-4 right-4 z-20 rounded-4xl p-5 transition-all duration-700 ease-editorial md:bottom-auto md:right-auto md:left-[var(--px)] md:top-[var(--py)] md:w-[23rem] ${
      show
        ? "pointer-events-auto translate-y-0 opacity-100"
        : "pointer-events-none translate-y-6 opacity-0"
    }`}
    aria-hidden={!show}
  >
    <div className="flex items-center gap-5">
      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-white/60">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-2xl leading-none">{product.name}</h3>
          <span className="font-mono text-sm opacity-70">{product.price}</span>
        </div>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] opacity-55">
          {product.desc}
        </p>
        <button
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-pastel-obsidian py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-transform hover:scale-[1.02] active:scale-95"
          tabIndex={show ? 0 : -1}
        >
          <ShoppingBag size={14} /> Add to Bag
        </button>
      </div>
    </div>
  </div>
);

const Hero = () => {
  const containerRef = useRef(null);
  const videoRefs = [useRef(null), useRef(null), useRef(null)];
  const timers = useRef([]);
  const activeRef = useRef(0);
  const goToRef = useRef(null);

  const [active, setActive] = useState(0);
  const [showProduct, setShowProduct] = useState(false);
  const reduced = usePrefersReducedMotion();

  /*
   * The sequence is driven by timers, not by video `timeupdate` events.
   * Autoplay is blocked often enough (iOS Low Power Mode, Safari, data saver)
   * that tying the product reveal to playback means the cards can silently
   * never appear. Video is decoration; the timeline runs either way.
   */
  useEffect(() => {
    const videos = videoRefs.map((ref) => ref.current);
    const clearTimers = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };

    const goTo = (index) => {
      clearTimers();
      activeRef.current = index;
      setActive(index);
      setShowProduct(false);

      videos.forEach((video, i) => {
        if (!video) return;
        gsap.to(video, {
          opacity: i === index ? 1 : 0,
          duration: 0.6,
          ease: "power2.out",
        });
        if (i === index) {
          try {
            video.currentTime = 0;
          } catch {
            /* not seekable yet — harmless */
          }
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });

      timers.current.push(
        setTimeout(() => setShowProduct(true), HERO_REVEAL_MS),
      );
      if (!reduced) {
        timers.current.push(
          setTimeout(
            () => goTo((index + 1) % HERO_PRODUCTS.length),
            HERO_SEGMENT_MS,
          ),
        );
      }
    };

    goToRef.current = goTo;
    gsap.set(videos.filter(Boolean), { opacity: 0 });
    goTo(0);

    return clearTimers;
  }, [reduced]);

  // Don't burn battery decoding video that's scrolled out of view.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRefs[activeRef.current]?.current;
        if (!video) return;
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        yPercent: 110,
        opacity: 0,
        duration: 1.6,
        ease: "power4.out",
        stagger: 0.15,
      });
    }, containerRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative h-[100svh] overflow-hidden bg-pastel-ivory"
    >
      {videoRefs.map((ref, i) => (
        <video
          key={i}
          ref={ref}
          src={`/assets/video/${i + 1}.mp4`}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0"
        />
      ))}

      {/* Legibility scrim — keeps the wordmark readable over any frame. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-pastel-ivory/55 via-transparent to-transparent" />

      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <div className="relative h-full w-full max-w-7xl px-6 md:px-8">
          {/*
            Each line sits in its own overflow mask so it can rise into place.
            The padding is in `em` so the glyph ink — which overflows a line box
            this tight — stays inside the element the mask clips to. Without it
            the mask shaves the wordmark and the tagline in half.
          */}
          {/* `absolute` resolves against the padding box, so restate the inset. */}
          <div className="absolute top-[20%] left-6 md:left-8">
            <div className="overflow-hidden">
              <h1 className="hero-line font-display text-[15vw] leading-[0.85] lowercase text-[#2c2c2c] pt-[0.14em] pb-[0.18em] md:text-[10vw]">
                lumiskin
              </h1>
            </div>
            <div className="mt-1 overflow-hidden">
              <p className="hero-line font-mono text-[9px] uppercase tracking-[0.3em] text-[#2c2c2c]/75 pt-[0.3em] pb-[0.5em] md:text-[11px]">
                Botanical Research — Sculptural Art
              </p>
            </div>
          </div>

          <ProductCard product={HERO_PRODUCTS[active]} show={showProduct} />

          {/* Segment indicators */}
          <div className="pointer-events-auto absolute bottom-10 left-6 flex items-center gap-3 md:left-8 md:bottom-12">
            {HERO_PRODUCTS.map((product, i) => (
              <button
                key={product.name}
                onClick={() => goToRef.current?.(i)}
                aria-label={`Show ${product.name}`}
                aria-current={i === active}
                className={`h-[3px] rounded-full transition-all duration-500 ease-editorial ${
                  i === active
                    ? "w-10 bg-[#2c2c2c]/70"
                    : "w-4 bg-[#2c2c2c]/25 hover:bg-[#2c2c2c]/45"
                }`}
              />
            ))}
          </div>

          <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#2c2c2c] opacity-55 md:flex md:bottom-12">
            <div className="font-mono text-[9px] uppercase tracking-[0.25em]">
              Scroll to Explore
            </div>
            <div className="h-12 w-px bg-[#2c2c2c]/40" />
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ *
 * Philosophy
 * ------------------------------------------------------------------ */

const Philosophy = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const original = el.textContent;
    const words = original.trim().split(/\s+/);
    el.innerHTML = words
      .map((word) => `<span class="inline-block mr-[0.25em]">${word}</span>`)
      .join("");

    if (reduced) {
      gsap.set(el.children, { opacity: 1 });
      return () => {
        el.textContent = original;
      };
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.children,
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 85%",
            scrub: true,
          },
        },
      );
    }, sectionRef);

    return () => {
      ctx.revert();
      el.textContent = original;
    };
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-pastel-obsidian px-6 py-28 text-pastel-ivory md:px-8"
    >
      <div className="pointer-events-none absolute inset-0 scale-110 opacity-[0.14] grayscale contrast-125">
        <img
          src="/assets/images/philosophy_texture.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl space-y-12 text-center">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.5em] opacity-40">
          Our Manifesto
        </h2>
        <p
          ref={textRef}
          className="font-display text-[26px] leading-[1.45] md:text-[42px] md:leading-[1.35]"
        >
          We believe skincare should be an immersive ritual, a delicate dialogue
          between nature and science. Our formulations are crafted like
          sculptural art — blending rare, potent botanicals with clinical
          precision. LumiSkin is more than a product; it is a sensory journey
          designed to elevate your daily routine into a moment of mindful
          luxury.
        </p>
        <div className="pt-6">
          <button className="group mx-auto flex items-center gap-4 border-b border-white/20 pb-2 text-[11px] font-semibold uppercase tracking-[0.25em] transition-colors hover:border-white">
            Explore the Philosophy
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ *
 * Collection
 * ------------------------------------------------------------------ */

const CollectionCard = ({ product }) => (
  <article data-reveal className="group">
    <div
      className={`relative aspect-square overflow-hidden rounded-4xl ${product.tint}`}
    >
      <img
        src={product.image}
        alt={`${product.name} soap bar`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-[900ms] ease-editorial group-hover:scale-[1.06]"
      />

      {product.tag && (
        <span className="absolute left-5 top-5 rounded-full bg-white/70 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] backdrop-blur-sm">
          {product.tag}
        </span>
      )}

      {/* Visible by default on touch, revealed on hover from md up. */}
      <div className="absolute inset-x-4 bottom-4 translate-y-0 opacity-100 transition-all duration-500 ease-editorial md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
        <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-pastel-obsidian/90 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-colors hover:bg-pastel-obsidian">
          <ShoppingBag size={14} /> Add to Bag
        </button>
      </div>
    </div>

    <div className="mt-5 flex items-baseline justify-between gap-4">
      <h3 className="font-display text-2xl">{product.name}</h3>
      <span className="font-mono text-sm opacity-60">${product.price}</span>
    </div>
    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] opacity-50">
      {product.notes}
    </p>
  </article>
);

const Collection = () => {
  const ref = useRef(null);
  useReveal(ref, { stagger: 0.09 });

  return (
    <section
      id="collection"
      ref={ref}
      className="bg-pastel-ivory px-6 py-28 md:px-8 md:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div data-reveal>
            <div className="eyebrow mb-6">The Collection — Six Bars</div>
            <h2 className="font-display text-5xl leading-[0.92] md:text-7xl">
              Sculpted in
              <br />
              <span className="italic opacity-55">small batches</span>
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-sm text-base font-light leading-relaxed opacity-60"
          >
            Cold-pressed, cured for six weeks, then finished by hand. Every bar
            carries the character of the season it was made in.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
          {COLLECTION.map((product) => (
            <CollectionCard key={product.name} product={product} />
          ))}
        </div>

        <div data-reveal className="mt-20 flex justify-center">
          <button className="group flex items-center gap-3 rounded-full border border-pastel-obsidian/15 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.25em] transition-colors hover:border-pastel-obsidian/40">
            View Full Catalogue
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ *
 * Protocol
 * ------------------------------------------------------------------ */

const ProtocolCard = ({ title, desc, step, color, image }) => (
  <div
    className={`sticky top-0 flex h-[100svh] w-full items-center justify-center ${color} px-6 py-20 md:p-8`}
  >
    <div className="grid w-full max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-24">
      <div className="space-y-5 md:space-y-8">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#2c2c2c] opacity-50">
          Step — 0{step}
        </div>
        <h3 className="font-display text-5xl leading-[0.95] text-[#2c2c2c] md:text-8xl">
          {title}
        </h3>
        <p className="max-w-md text-base font-light leading-relaxed text-[#2c2c2c] opacity-70 md:text-xl">
          {desc}
        </p>
        <button className="rounded-full bg-[#2c2c2c] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-white transition-transform hover:scale-105 md:px-8 md:py-4">
          Learn More
        </button>
      </div>

      <div className="group glass-card relative aspect-[4/3] overflow-hidden md:aspect-square">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
          <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-white opacity-90">
            Visual Protocol // LSK-0{step}
          </div>
          <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-white opacity-50">
            LumiSkin™
          </div>
        </div>
      </div>
    </div>
  </div>
);

const PROTOCOL = [
  {
    title: "Botanical Research",
    desc: "We source rare minerals and organic extracts from protected biomes.",
    step: 1,
    color: "bg-[#F2F0E9]",
    image: "/assets/images/protocol_step_1_1772750372192.png",
  },
  {
    title: "Sculptural Molding",
    desc: "Each bar is hand-pressed into proprietary geometries to optimise grip and surface area.",
    step: 2,
    color: "bg-[#E8D5F5]",
    image: "/assets/images/protocol_step_2_1772750392459.png",
  },
  {
    title: "Eco-Luxe Delivery",
    desc: "Packaged in carbon-neutral glass and compostable silk-touch fibres.",
    step: 3,
    color: "bg-[#D4F1F9]",
    image: "/assets/images/protocol_step_3_1772750406290.png",
  },
];

const Protocol = () => (
  <section id="protocol" className="relative">
    {PROTOCOL.map((data) => (
      <ProtocolCard key={data.step} {...data} />
    ))}
  </section>
);

/* ------------------------------------------------------------------ *
 * Features
 * ------------------------------------------------------------------ */

const Features = () => {
  const ref = useRef(null);
  useReveal(ref, { stagger: 0.1 });

  return (
    <section ref={ref} className="bg-pastel-ivory px-6 py-28 md:px-8 md:py-40">
      <div className="mx-auto max-w-7xl space-y-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div data-reveal>
            <div className="eyebrow mb-6">Why LumiSkin</div>
            <h2 className="font-display text-5xl leading-[0.92] text-[#2c2c2c] md:text-8xl">
              Artifacts of
              <br />
              <span className="italic opacity-55">Pure Intent</span>
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-sm pb-2 text-base font-light leading-relaxed text-[#2c2c2c] opacity-60"
          >
            Every detail of the LumiSkin experience is engineered for
            performance and aesthetics.
          </p>
        </div>

        <div className="grid h-auto grid-cols-1 gap-6 text-[#2c2c2c] md:h-[600px] md:grid-cols-4 md:grid-rows-2">
          <div
            data-reveal
            className="group relative min-h-[420px] overflow-hidden rounded-4xl md:col-span-2 md:row-span-2 md:min-h-0"
          >
            <img
              src="/assets/images/features_eco_molds_1772750825033.png"
              alt="Sculptural eco-conscious soap molds"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 text-white md:p-12">
              <Recycle size={30} strokeWidth={1.2} className="mb-6" />
              <h4 className="mb-3 font-display text-3xl">
                Eco-Conscious Molds
              </h4>
              <p className="max-w-sm text-sm font-light leading-relaxed opacity-80">
                Proprietary geometries designed to reduce water retention,
                ensuring zero waste in your daily ritual.
              </p>
            </div>
          </div>

          <div
            data-reveal
            className="glass-card flex flex-col justify-between gap-10 rounded-4xl bg-pastel-peach/40 p-8 transition-transform duration-500 ease-editorial hover:-translate-y-2"
          >
            <FlaskConical size={26} strokeWidth={1.2} />
            <div>
              <h4 className="mb-2 font-display text-2xl">Rare Minerals</h4>
              <p className="text-xs font-light leading-relaxed opacity-70">
                Infused with pristine Icelandic silt and mineral-rich volcanic
                clay.
              </p>
            </div>
          </div>

          <div
            data-reveal
            className="glass-card flex flex-col justify-between gap-10 rounded-4xl bg-pastel-aloe/40 p-8 transition-transform duration-500 ease-editorial hover:-translate-y-2"
          >
            <Sparkles size={26} strokeWidth={1.2} />
            <div>
              <h4 className="mb-2 font-display text-2xl">Silk Touch</h4>
              <p className="text-xs font-light leading-relaxed opacity-70">
                Micro-milled botanicals create an ultra-soft, lathering texture.
              </p>
            </div>
          </div>

          <div
            data-reveal
            className="group relative min-h-[280px] overflow-hidden rounded-4xl md:col-span-2 md:row-span-1 md:min-h-0"
          >
            <img
              src="/assets/images/features_hydration_1772751008880.png"
              alt="Hydration"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-pastel-obsidian/45 backdrop-blur-[2px]" />
            <div className="absolute inset-0 flex flex-col justify-between p-8 text-white">
              <Droplets size={26} strokeWidth={1.2} />
              <div className="md:w-2/3">
                <h4 className="mb-2 font-display text-2xl">24h Hydration</h4>
                <p className="text-sm font-light leading-relaxed opacity-80">
                  Clinical-grade moisture lock utilising advanced organic lipid
                  barriers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ *
 * Newsletter — posts to Netlify Forms (stub form lives in index.html)
 * ------------------------------------------------------------------ */

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  const onSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (!email || status === "sending") return;

      setStatus("sending");
      try {
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            "form-name": "newsletter",
            "bot-field": "",
            email,
          }).toString(),
        });
        setStatus(res.ok ? "done" : "error");
        if (res.ok) setEmail("");
      } catch {
        setStatus("error");
      }
    },
    [email, status],
  );

  return (
    <div className="rounded-4xl border border-white/30 bg-white/50 p-8 shadow-xl backdrop-blur-xl">
      <h4 className="font-display text-2xl">The Quiet List</h4>
      <p className="mt-2 text-xs font-light leading-relaxed opacity-60">
        New batches, restocks and studio notes. Roughly once a month.
      </p>

      {status === "done" ? (
        <p className="mt-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] opacity-70">
          <Check size={15} /> You're on the list
        </p>
      ) : (
        <form onSubmit={onSubmit} className="relative mt-6">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="your@email.com"
            className="w-full border-b border-black/15 bg-transparent py-2 pr-10 text-sm transition-colors placeholder:opacity-40 focus:border-black focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            aria-label="Subscribe"
            className="absolute right-0 top-1.5 p-1 transition-transform hover:translate-x-0.5 disabled:opacity-40"
          >
            <ArrowRight size={19} />
          </button>
          {status === "error" && (
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.15em] opacity-60">
              Couldn't subscribe just now — please try again.
            </p>
          )}
        </form>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ *
 * Footer
 * ------------------------------------------------------------------ */

const Footer = () => (
  <footer
    id="contact"
    className="relative z-10 border-t border-black/5 bg-pastel-lavender/15 px-6 pb-12 pt-24 md:px-8 md:pt-32"
  >
    <div className="mx-auto max-w-7xl">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
        <div className="space-y-5 md:col-span-4">
          <div className="font-display text-3xl">LumiSkin</div>
          <p className="max-w-xs text-sm font-light leading-relaxed opacity-60">
            Handcrafted botanical soap, sculpted into form. Made in small
            batches, cured slowly, wrapped in compostable silk-touch fibre.
          </p>
          <div className="flex items-center gap-2 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] opacity-50">
            <Leaf size={13} /> Carbon-neutral shipping
          </div>
        </div>

        <div className="md:col-span-2">
          <h4 className="mb-5 font-mono text-[10px] uppercase tracking-[0.25em] opacity-50">
            Explore
          </h4>
          <ul className="space-y-3 text-sm opacity-70">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link-underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="mb-5 font-mono text-[10px] uppercase tracking-[0.25em] opacity-50">
            Support
          </h4>
          <ul className="space-y-3 text-sm opacity-70">
            <li>
              <a href="#contact" className="link-underline">
                Shipping &amp; Returns
              </a>
            </li>
            <li>
              <a href="#contact" className="link-underline">
                Ingredients
              </a>
            </li>
            <li>
              <a href="#contact" className="link-underline">
                Store Locator
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <Newsletter />
        </div>
      </div>

      <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-black/5 pt-8 md:flex-row">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-50">
          © {new Date().getFullYear()} LumiSkin Studio
        </p>
        <div className="flex gap-5 opacity-60">
          <a href="#contact" aria-label="LumiSkin on Instagram">
            <Instagram
              size={18}
              className="transition-opacity hover:opacity-100"
            />
          </a>
          <a href="#contact" aria-label="LumiSkin on Twitter">
            <Twitter
              size={18}
              className="transition-opacity hover:opacity-100"
            />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

/* ------------------------------------------------------------------ */

export default function App() {
  return (
    <main className="noise-overlay">
      <Navbar />
      <Hero />
      <Philosophy />
      <Collection />
      <Protocol />
      <Features />
      <Footer />
    </main>
  );
}
