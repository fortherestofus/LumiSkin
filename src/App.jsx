import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ShoppingBag,
  Menu,
  ArrowRight,
  Instagram,
  Twitter,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 px-8 py-4 glass-island rounded-full flex items-center gap-12">
      <div className="text-xl font-display font-bold tracking-tight">
        LumiSkin
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium opacity-70">
        <a href="#hero" className="hover:opacity-100 transition-opacity">
          Collection
        </a>
        <a href="#about" className="hover:opacity-100 transition-opacity">
          Philosophy
        </a>
        <a href="#contact" className="hover:opacity-100 transition-opacity">
          Boutique
        </a>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
          <ShoppingBag size={20} />
        </button>
        <button className="bg-pastel-obsidian text-white px-6 py-2 rounded-full text-sm font-semibold hover:scale-105 transition-transform">
          Shop
        </button>
      </div>
    </nav>
  );
};

const ProductCard = ({ product, show, pos }) => {
  return (
    <div
      className={`absolute transition-all duration-700 ease-out glass-card p-6 w-96 pointer-events-auto
        ${show ? "opacity-100 translate-y-0 translate-x-0" : "opacity-0 translate-y-10 translate-x-10"}`}
      style={{ left: pos.x, top: pos.y }}
    >
      <div className="flex gap-6 items-center">
        <div className="w-24 h-24 bg-white/40 rounded-2xl overflow-hidden flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-2">
          <div className="font-display font-semibold text-xl">
            {product.name}
          </div>
          <div className="font-mono text-sm opacity-60">
            {product.price} — {product.desc}
          </div>
          <button className="bg-pastel-obsidian text-white w-full py-2 rounded-xl text-sm font-semibold hover:scale-105 active:scale-95 transition-all">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const vid1 = useRef(null);
  const vid2 = useRef(null);
  const vid3 = useRef(null);
  const videoRefs = [vid1, vid2, vid3];

  const [activeSegment, setActiveSegment] = React.useState(0);
  const [showProduct, setShowProduct] = React.useState(false);

  const products = [
    {
      name: "Aurora Petal",
      price: "$24",
      desc: "Soft Lavender & Silk",
      pos: { x: "60%", y: "25%" },
      image: "/assets/images/hero_product_aurora_petal_1772751530768.png",
    },
    {
      name: "Jade Mist",
      price: "$22",
      desc: "Cooling Aloe & Matcha",
      pos: { x: "10%", y: "60%" },
      image: "/assets/images/hero_product_jade_mist.png",
    },
    {
      name: "Peach Quartz",
      price: "$26",
      desc: "Warm Citrus & Clay",
      pos: { x: "55%", y: "50%" },
      image:
        "https://images.unsplash.com/photo-1595126731003-7355b1083bbf?q=80&w=1000&auto=format&fit=crop",
    },
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      const videos = videoRefs.map((v) => v.current);
      let currentSeg = 0;
      let productVisible = false;

      // Initialize videos
      videos.forEach((vid, i) => {
        if (vid) {
          vid.pause();
          vid.currentTime = 0;
          gsap.set(vid, { opacity: i === 0 ? 1 : 0 });
          if (i === 0)
            vid.play().catch((e) => console.log("Autoplay prevented:", e));
        }
      });

      // Time update listeners for exactly 4-second reveal, 8-second switch
      const timeUpdateHandlers = videos.map((vid, i) => {
        const handler = () => {
          if (currentSeg === i) {
            if (vid.currentTime >= 4.0 && !productVisible) {
              productVisible = true;
              setShowProduct(true);
            }

            // Switch when video is almost at its end (videos are ~8 seconds long)
            // This guarantees we don't accidentally pause before the time check
            if (vid.duration && vid.currentTime >= vid.duration - 0.2) {
              const nextSeg = (currentSeg + 1) % 3;

              productVisible = false;
              setShowProduct(false); // Hide current product
              setActiveSegment(nextSeg); // Update state to next product

              const nextVid = videos[nextSeg];
              const oldVid = vid;

              gsap.to(oldVid, { opacity: 0, duration: 0.5 });
              oldVid.pause();

              if (nextVid) {
                gsap.to(nextVid, { opacity: 1, duration: 0.5 });
                nextVid.currentTime = 0;
                nextVid
                  .play()
                  .catch((e) => console.log("Autoplay prevented:", e));
              }

              currentSeg = nextSeg;
            }
          }
        };
        vid.addEventListener("timeupdate", handler);
        return () => vid.removeEventListener("timeupdate", handler);
      });

      // Title Animation
      gsap.from(".hero-title", {
        y: 100,
        opacity: 0,
        duration: 2,
        ease: "power4.out",
        stagger: 0.2,
      });

      return () => {
        timeUpdateHandlers.forEach((cleanup) => cleanup());
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen bg-pastel-ivory overflow-hidden"
    >
      {/* Sequence Videos Container */}
      {videoRefs.map((ref, i) => (
        <video
          key={i}
          ref={ref}
          src={`/assets/video/${i + 1}.mp4`}
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      ))}

      {/* Floating Content Area */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <div className="w-full h-full max-w-7xl px-8 relative">
          <div className="absolute top-1/4 left-8 overflow-hidden">
            <h1 className="hero-title text-[10vw] leading-[0.8] font-display font-bold text-[#2c2c2c] lowercase">
              LumiSkin
            </h1>
            <p className="hero-title font-mono text-xs uppercase tracking-widest text-[#2c2c2c]/80 mt-4">
              Botanical Research — Sculptural Art
            </p>
          </div>

          {/* Dynamic Product Cards */}
          <ProductCard
            product={products[activeSegment]}
            show={showProduct}
            pos={products[activeSegment].pos}
          />

          {/* Scroll Indicator */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 text-[#2c2c2c]">
            <div className="text-[10px] font-mono tracking-tighter uppercase">
              Scroll to Explore
            </div>
            <div className="w-[1px] h-12 bg-[#2c2c2c]/50" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Philosophy = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Word-by-word reveal
      const words = textRef.current.innerText.split(" ");
      textRef.current.innerHTML = words
        .map(
          (word) =>
            `<span class="inline-block opacity-20 mr-1 md:mr-2">${word}</span>`,
        )
        .join("");

      gsap.to(textRef.current.children, {
        opacity: 1,
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 80%",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="min-h-screen bg-pastel-obsidian text-pastel-ivory flex items-center justify-center px-8 relative overflow-hidden"
    >
      {/* Background Parallax Texture */}
      <div className="absolute inset-0 opacity-10 pointer-events-none grayscale contrast-125 scale-110">
        <img
          src="https://images.unsplash.com/photo-1600175124065-989254099411?auto=format&fit=crop&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
        <h2 className="text-sm font-mono uppercase tracking-[0.5em] opacity-40">
          Our Manifesto
        </h2>
        <p
          ref={textRef}
          className="text-2xl md:text-4xl font-display leading-relaxed opacity-90"
        >
          We believe skincare should be an immersive ritual, a delicate dialogue
          between nature and science. Our formulations are crafted like
          sculptural art—blending rare, potent botanicals with clinical
          precision. LumiSkin is more than a product; it is a sensory journey
          designed to elevate your daily routine into a moment of mindful
          luxury. Every drop is a testament to purity, efficacy, and the quiet
          beauty of intentional care.
        </p>
        <div className="pt-12">
          <button className="group flex items-center gap-4 mx-auto text-xl font-accent border-b border-white/20 pb-2 hover:border-white transition-all uppercase tracking-widest text-xs font-bold">
            Explore the Philosophy{" "}
            <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

const ProtocolCard = ({ title, desc, step, color, image }) => {
  return (
    <div
      className={`sticky top-0 h-screen w-full flex items-center justify-center ${color} p-8`}
    >
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-24 items-center">
        <div className="space-y-8">
          <div className="text-sm font-mono opacity-50 text-[#2c2c2c]">
            Step — 0{step}
          </div>
          <h3 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] text-[#2c2c2c]">
            {title}
          </h3>
          <p className="text-xl md:text-2xl font-light opacity-70 leading-relaxed max-w-md text-[#2c2c2c]">
            {desc}
          </p>
          <button className="px-8 py-4 bg-[#2c2c2c] text-white rounded-full text-sm font-bold uppercase tracking-widest hover:scale-105 transition-transform">
            Learn More
          </button>
        </div>
        <div className="aspect-square glass-card flex items-center justify-center relative overflow-hidden group">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 p-8 flex justify-between items-end">
            <div className="text-[10px] font-mono opacity-90 uppercase tracking-tighter text-white">
              Interactive Visual Protocol // LSK-0{step}
            </div>
            <div className="text-[10px] font-mono opacity-50 uppercase tracking-tighter text-white">
              LumiSkin™
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Protocol = () => {
  const protocolData = [
    {
      title: "Botanical Research",
      desc: "We source rare minerals and organic extracts from protected biomes.",
      step: 1,
      color: "bg-[#F2F0E9]",
      image: "/assets/images/protocol_step_1_1772750372192.png",
    },
    {
      title: "Sculptural Molding",
      desc: "Each bar is hand-pressed into proprietary geometries to optimize grip and surface area.",
      step: 2,
      color: "bg-[#E8D5F5]",
      image: "/assets/images/protocol_step_2_1772750392459.png",
    },
    {
      title: "Eco-Luxe Delivery",
      desc: "Packaged in carbon-neutral glass and compostable silk-touch fibers.",
      step: 3,
      color: "bg-[#D4F1F9]",
      image: "/assets/images/protocol_step_3_1772750406290.png",
    },
  ];

  return (
    <section id="protocol" className="relative">
      {protocolData.map((data, i) => (
        <ProtocolCard key={i} {...data} />
      ))}
    </section>
  );
};

const Features = () => {
  return (
    <section className="py-32 px-8 bg-pastel-ivory">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <h2 className="text-6xl md:text-8xl font-display leading-[0.8] font-bold text-[#2c2c2c]">
            Artifacts of
            <br /> <span className="italic opacity-60">Pure Intent</span>
          </h2>
          <p className="max-w-sm text-lg opacity-60 font-light text-[#2c2c2c] pb-2">
            Every detail of the LumiSkin experience is engineered for
            performance and aesthetics.
          </p>
        </div>

        {/* Bento Box Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[600px] text-[#2c2c2c]">
          {/* Feature 1: Large Image Focus */}
          <div className="md:col-span-2 md:row-span-2 rounded-4xl overflow-hidden relative group">
            <img
              src="/assets/images/features_eco_molds_1772750825033.png"
              alt="Botanical Ingredients"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 p-12 text-white">
              <div className="text-4xl mb-6">♻️</div>
              <h4 className="text-3xl font-display font-medium mb-2">
                Eco-Conscious Molds
              </h4>
              <p className="opacity-80 font-light text-sm max-w-sm">
                Proprietary geometries designed to reduce water retention,
                ensuring zero waste in your daily ritual.
              </p>
            </div>
          </div>

          {/* Feature 2: Clean Text Card */}
          <div className="md:col-span-1 md:row-span-1 glass-card bg-pastel-peach/40 rounded-4xl p-8 flex flex-col justify-between group hover:-translate-y-2 transition-transform duration-500">
            <div className="text-3xl">🧪</div>
            <div>
              <h4 className="text-xl font-display font-medium mb-2">
                Rare Minerals
              </h4>
              <p className="text-xs opacity-70 font-light leading-relaxed">
                Infused with pristine Icelandic silt & mineral-rich volcanic
                clay.
              </p>
            </div>
          </div>

          {/* Feature 3: Clean Text Card */}
          <div className="md:col-span-1 md:row-span-1 glass-card bg-pastel-aloe/40 rounded-4xl p-8 flex flex-col justify-between group hover:-translate-y-2 transition-transform duration-500 delay-75">
            <div className="text-3xl">✨</div>
            <div>
              <h4 className="text-xl font-display font-medium mb-2">
                Silk Touch
              </h4>
              <p className="text-xs opacity-70 font-light leading-relaxed">
                Micro-milled botanicals create an ultra-soft, lathering texture.
              </p>
            </div>
          </div>

          {/* Feature 4: Wide Horizontal Card with Background Image */}
          <div className="md:col-span-2 md:row-span-1 rounded-4xl overflow-hidden relative group">
            <img
              src="/assets/images/features_hydration_1772751008880.png"
              alt="Hydration"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-pastel-obsidian/40 backdrop-blur-[2px] pointer-events-none" />
            <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
              <div className="text-3xl">💧</div>
              <div className="md:w-1/2">
                <h4 className="text-2xl font-display font-medium mb-2">
                  24h Hydration
                </h4>
                <p className="opacity-80 font-light text-sm">
                  Clinical-grade moisture lock utilizing advanced organic lipid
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

export default function App() {
  return (
    <main className="noise-overlay">
      <Navbar />
      <Hero />
      <Philosophy />
      <Protocol />
      <Features />

      <footer className="bg-pastel-lavender/10 py-24 px-8 border-t border-black/5 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="text-2xl font-display font-bold">LumiSkin</div>
            <p className="text-sm opacity-60">
              © 2024 LumiSkin Studio. All rights reserved.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-sm opacity-70">
              <li>
                <a href="#">The Collection</a>
              </li>
              <li>
                <a href="#">Bespoke Service</a>
              </li>
              <li>
                <a href="#">Store Locator</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Connect</h4>
            <div className="flex gap-4">
              <Instagram
                size={20}
                className="hover:text-black cursor-pointer transition-colors"
              />
              <Twitter
                size={20}
                className="hover:text-black cursor-pointer transition-colors"
              />
            </div>
          </div>
          <div className="bg-white/40 p-8 rounded-4xl border border-white/20 shadow-xl">
            <h4 className="font-bold mb-4">Newsletter</h4>
            <div className="relative">
              <input
                type="text"
                placeholder="your@email.com"
                className="w-full bg-transparent border-b border-black/10 py-2 pr-10 focus:outline-none focus:border-black transition-colors"
              />
              <ArrowRight className="absolute right-0 top-2" size={20} />
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
