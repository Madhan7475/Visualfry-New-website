import { useState, useEffect, useRef } from "react";

const LOGO_URL = "/VFS_LOGO-01.png";

const services = [
  { id: 1, icon: "🌐", title: "Web Design", desc: "Pixel-perfect websites that convert visitors into clients. Built for speed, beauty, and impact.", color: "#9b5de5", accent: "#c77dff",
    full: "We design and develop websites that don't just look stunning — they perform. From landing pages to full-scale web apps, every project is engineered for speed, accessibility, and conversion. Our process includes deep-dive discovery, wireframing, UI/UX design, and clean, scalable code.",
    features: ["Custom UI/UX Design", "Responsive Development", "SEO-Optimized Structure", "Performance Audits", "CMS Integration", "E-commerce Solutions"] },
  { id: 2, icon: "🎨", title: "Graphic Design", desc: "Visual identities and brand assets that make your business unforgettable at first glance.", color: "#7b2d8b", accent: "#e040fb",
    full: "Your brand is more than a logo — it's a feeling. We craft visual identities that communicate your values instantly, from brand strategy and logo design to full collateral suites. Every colour, typeface, and composition is chosen with intention.",
    features: ["Logo & Brand Identity", "Brand Guidelines", "Print Collateral", "Social Media Kits", "Packaging Design", "Illustration"] },
  { id: 3, icon: "🎙️", title: "Podcast", desc: "Professional podcast production — from recording to mastering — that amplifies your voice.", color: "#5e35b1", accent: "#b388ff",
    full: "We handle every stage of podcast production — planning, recording, editing, sound design, mastering, and distribution. Whether you're launching a new show or elevating an existing one, we ensure every episode sounds world-class.",
    features: ["Episode Planning", "Studio Recording", "Audio Editing & Mixing", "Sound Design", "Cover Art Design", "Multi-platform Distribution"] },
  { id: 4, icon: "✨", title: "Visual Effects", desc: "Mind-bending VFX that elevate your content to cinematic levels of wonder.", color: "#6a1b9a", accent: "#ea80fc",
    full: "From subtle compositing to jaw-dropping practical-digital hybrid effects, our VFX team brings the impossible to life. We work across post-production pipelines to seamlessly integrate effects that serve the story.",
    features: ["Compositing", "Green Screen Keying", "Particle Systems", "3D Integration", "Color Grading", "Title Sequences"] },
  { id: 5, icon: "🎬", title: "Video Production", desc: "End-to-end video creation — story, shoot, edit — crafted for maximum audience engagement.", color: "#4527a0", accent: "#7c4dff",
    full: "We tell stories that move people. Our full-service production covers pre-production planning, shooting with professional-grade equipment, and post-production polish. From brand films to social content, we deliver videos that stop the scroll.",
    features: ["Concept Development", "Scriptwriting", "Professional Cinematography", "Drone Footage", "Post-Production", "Social Cuts"] },
  { id: 6, icon: "🎞️", title: "Motion Graphics", desc: "Dynamic animations and motion design that bring your brand's story to life in every frame.", color: "#311b92", accent: "#d500f9",
    full: "Motion is the language of the modern web. We create animated logos, explainer videos, kinetic typography, UI animations, and broadcast-quality motion packages. Every frame is designed to captivate and communicate.",
    features: ["Animated Logos", "Explainer Videos", "Kinetic Typography", "UI Micro-animations", "Broadcast Packages", "Reel Production"] },
];

const stats = [
  { value: "300+", label: "Satisfied Clients" },
  { value: "16+", label: "Ongoing Projects" },
  { value: "100%", label: "On-Time Delivery" },
  { value: "13+", label: "Years Experience" },
];

const testimonials = [
  { name: "Arjun Mehta", role: "CEO, TechFlow", text: "Visualfry transformed our brand presence completely. The website they built for us drives real leads every week.", initials: "AM" },
  { name: "Priya Sharma", role: "Founder, Bloom Organic", text: "The motion graphics they created made our product launch viral. Absolutely world-class creative team.", initials: "PS" },
  { name: "Karan Bose", role: "Marketing Head, Nexora", text: "Their podcast production is flawless. Professional quality, always delivered on time. Highly recommend!", initials: "KB" },
];

const DEFAULT_WORKS = [
  {
    id: 1,
    title: "BrandForge Identity",
    category: "Graphic Design",
    bg: "linear-gradient(135deg,#7b2d8b,#311b92)",
    desc: "Full brand identity system for a Bangalore fintech startup.",
    tags: ["Branding", "Logo", "Guidelines"],
    client: "BrandForge Fintech",
    fullDescription: "A complete overhaul of the BrandForge visual identity to align with their pivot towards Gen-Z investors. We developed a modular logo system and a high-contrast color palette that breaks the mold of traditional finance.",
    challenge: "The existing brand felt 'corporate' and dated, failing to attract younger users who perceive traditional fintech as inaccessible and boring.",
    solution: "We introduced a 'Dynamic Neon' aesthetic combined with brutalist typography, creating a sense of urgency and modernity that resonates with digital natives.",
    results: "30% increase in app downloads within the first month and a successful Series A funding round with a refreshed brand pitch.",
    images: ["/work/brandforge-1.jpg", "/work/brandforge-2.jpg"]
  },
  {
    id: 2,
    title: "NexoraWeb Platform",
    category: "Web Design",
    bg: "linear-gradient(135deg,#4527a0,#6a1b9a)",
    desc: "Custom web application with complex dashboard UI.",
    tags: ["Web", "UI/UX", "React"],
    client: "Nexora Systems",
    fullDescription: "Developing a high-performance B2B dashboard that simplifies complex data analytics into intuitive, actionable insights for enterprise managers.",
    challenge: "The client struggled with data overload; users were overwhelmed by the sheer volume of information on the screen, leading to high churn rates.",
    solution: "Implemented a 'Progressive Disclosure' UI pattern, where only essential data is shown initially, with deeper layers accessible via intuitive drilling.",
    results: "Reduction in task completion time by 45% and a significant improvement in user satisfaction scores (NPS) from 6.2 to 8.8.",
    images: ["/work/nexora-1.jpg", "/work/nexora-2.jpg"]
  },
  {
    id: 3,
    title: "TechCast Series",
    category: "Podcast",
    bg: "linear-gradient(135deg,#5e35b1,#7b2d8b)",
    desc: "12-episode tech podcast — recorded, edited, distributed.",
    tags: ["Podcast", "Audio", "Cover Art"],
    client: "TechCast Network",
    fullDescription: "A premium audio series exploring the future of AI in India, featuring interviews with top CTOs and founders across the ecosystem.",
    challenge: "Recording high-fidelity audio across multiple remote locations while maintaining a consistent sonic brand and professional polish.",
    solution: "Deployed a customized remote-recording pipeline with local backup and a rigorous post-production mastering process to ensure world-class sound.",
    results: "Over 100k organic downloads across Spotify and Apple Podcasts, reaching the Top 10 Tech charts in India.",
    images: ["/work/techcast-1.jpg", "/work/techcast-2.jpg"]
  },
  {
    id: 4,
    title: "Bloom Launch Film",
    category: "Video Production",
    bg: "linear-gradient(135deg,#311b92,#4527a0)",
    desc: "Product launch video that garnered 2M+ organic views.",
    tags: ["Video", "VFX", "Social"],
    client: "Bloom Organic",
    fullDescription: "A high-energy product launch film designed to evoke the purity and vibrancy of Bloom's organic skincare line through cinematic visuals.",
    challenge: "Capturing the 'invisible' quality of organic ingredients and making them look visually appealing and premium on camera.",
    solution: "Used extreme macro cinematography combined with subtle VFX overlays to highlight the cellular-level purity of the products.",
    results: "2.4M organic views on Instagram Reels and a 200% spike in pre-order sales during the launch week.",
    images: ["/work/bloom-1.jpg", "/work/bloom-2.jpg"]
  },
  {
    id: 5,
    title: "MetaMotion Reel",
    category: "Motion Graphics",
    bg: "linear-gradient(135deg,#6a1b9a,#9b5de5)",
    desc: "Animated brand reel for a Web3 creative agency.",
    tags: ["Motion", "3D", "Animation"],
    client: "MetaMotion Agency",
    fullDescription: "An experimental motion reel showcasing the agency's capabilities in 3D space, kinetic typography, and abstract digital art.",
    challenge: "The brand needed to look 'future-proof' and high-tech without falling into the generic 'blue grid' Web3 clichés.",
    solution: "Crafted a fluid, organic motion system using 3D glassmorphism and a rhythmic edit synced to a custom electronic soundtrack.",
    results: "Successfully attracted three Fortune 500 clients seeking innovative digital experiences within two months of the reel's launch.",
    images: ["/work/metamotion-1.jpg", "/work/metamotion-2.jpg"]
  },
  {
    id: 6,
    title: "CinemaVFX Short",
    category: "Visual Effects",
    bg: "linear-gradient(135deg,#7c4dff,#d500f9)",
    desc: "Award-nominated short film VFX and compositing work.",
    tags: ["VFX", "Compositing", "Grade"],
    client: "IndieCinema Labs",
    fullDescription: "A sci-fi short film requiring seamless integration of digital environments with practical footage, focusing on atmosphere and realism.",
    challenge: "Creating a believable alien landscape on a limited budget without making the VFX look 'plastic' or artificial.",
    solution: "Utilized a hybrid approach: practical set pieces for the foreground and highly detailed matte paintings for the background, blended via advanced compositing.",
    results: "Official selection at 3 international film festivals and an award for Best Visual Effects in the Short Film category.",
    images: ["/work/cinema-1.jpg", "/work/cinema-2.jpg"]
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function AnimatedCounter({ value, trigger }) {
  const [count, setCount] = useState(0);
  const numeric = parseInt(value);
  const suffix = value.replace(/[0-9]/g, "");
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const duration = 1800;
    const frameRate = 60;
    const totalFrames = duration / (1000 / frameRate);
    const step = numeric / totalFrames;
    const timer = setInterval(() => {
      start += step;
      if (start >= numeric) { setCount(numeric); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 1000 / frameRate);
    return () => clearInterval(timer);
  }, [trigger, numeric]);
  return <span>{count}{suffix}</span>;
}

// ─── PAGES ─────────────────────────────────────────────────────────────────────

function WorkDetailPage({ work, onBack, onQuote }) {
  const [ref, inView] = useInView(0.1);
  return (
    <div style={{ minHeight: "100vh", paddingTop: 100, padding: "120px 5% 80px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }} ref={ref}>
        <button onClick={onBack} style={{
          background: "rgba(155,93,229,0.1)", border: "1px solid rgba(155,93,229,0.3)",
          color: "#c77dff", padding: "10px 20px", borderRadius: 50, cursor: "pointer",
          fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13,
          marginBottom: 48, display: "flex", alignItems: "center", gap: 8,
          transition: "all 0.3s ease",
        }}>← Back to Portfolio</button>

        <div style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(30px)", transition: "all 0.7s ease", textAlign: "center" }}>
          <div style={{ fontSize: 12, color: "#c77dff", letterSpacing: "0.2em", fontWeight: 600, marginBottom: 16 }}>CASE STUDY</div>
          <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(32px,5vw,64px)", lineHeight: 1.05, marginBottom: 12 }}>
            {work.title}
          </h1>
          <div style={{ display: "flex", gap: 20, alignItems: "center", justifyContent: "center", marginBottom: 48 }}>
            <span style={{ fontSize: 14, color: "rgba(232,224,240,0.8)", fontFamily: "'Poppins',sans-serif" }}>
              <strong>Category:</strong> {work.category}
            </span>
          </div>

          <div style={{ height: 400, background: work.thumbnail ? `url(${work.thumbnail}) center/cover` : work.bg, borderRadius: 32, marginBottom: 64, position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}>
             {!work.thumbnail && (
               <>
                 <div style={{ position: "absolute", inset: 0, opacity: 0.1, backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
                 <div style={{ fontSize: 120, opacity: 0.2, filter: "blur(2px)" }}>{work.title[0]}</div>
               </>
             )}
          </div>

          <div style={{ maxWidth: 750, margin: "0 auto", textAlign: "center" }}>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 20, lineHeight: 1.8, color: "rgba(232,224,240,0.8)", marginBottom: 64 }}>
              {work.fullDescription}
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32, marginBottom: 64 }}>
              <div style={{ padding: "32px", borderRadius: 24, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(155,93,229,0.15)", textAlign: "center" }}>
                <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 16, color: "#c77dff" }}>The Challenge</h3>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, lineHeight: 1.7, color: "rgba(232,224,240,0.6)" }}>{work.challenge}</p>
              </div>
              <div style={{ padding: "32px", borderRadius: 24, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(155,93,229,0.15)", textAlign: "center" }}>
                <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 16, color: "#c77dff" }}>The Solution</h3>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, lineHeight: 1.7, color: "rgba(232,224,240,0.6)" }}>{work.solution}</p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 20, marginBottom: 64 }}>
              {work.gallery && work.gallery.map((url, i) => (
                <div key={i} style={{ borderRadius: 20, overflow: "hidden", border: "1px solid rgba(155,93,229,0.2)", background: "rgba(0,0,0,0.2)", aspectRatio: "16/9" }}>
                  {url.match(/\.(mp4|webm|ogg)$/i) ? (
                    <video src={url} controls style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <img src={url} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  )}
                </div>
              ))}
            </div>

            <div style={{ padding: "40px", borderRadius: 32, background: "linear-gradient(135deg, rgba(155,93,229,0.1), rgba(123,45,139,0.05))", border: "1px solid rgba(155,93,229,0.2)", marginBottom: 64, textAlign: "center" }}>
              <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, marginBottom: 16, color: "#c77dff" }}>The Impact</h3>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 17, lineHeight: 1.7, color: "rgba(232,224,240,0.85)", fontStyle: "italic" }}>
                "{work.results}"
              </p>
            </div>

            <div style={{ textAlign: "center" }}>
              <button className="btn-primary" onClick={onQuote} style={{ fontSize: 16 }}>
                Get a Similar Result ✦
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


function ServiceDetailPage({ service, onBack, onQuote }) {
  const [ref, inView] = useInView(0.1);
  return (
    <div style={{ minHeight: "100vh", paddingTop: 100, padding: "120px 5% 80px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }} ref={ref}>
        <button onClick={onBack} style={{
          background: "rgba(155,93,229,0.1)", border: "1px solid rgba(155,93,229,0.3)",
          color: "#c77dff", padding: "10px 20px", borderRadius: 50, cursor: "pointer",
          fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13,
          marginBottom: 48, display: "flex", alignItems: "center", gap: 8,
          transition: "all 0.3s ease",
        }}>← Back</button>

        <div style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(30px)", transition: "all 0.7s ease" }}>
          <div style={{ fontSize: 72, marginBottom: 24, lineHeight: 1, filter: `drop-shadow(0 0 20px ${service.accent})` }}>{service.icon}</div>
          <div style={{ fontSize: 12, color: service.accent, letterSpacing: "0.2em", fontWeight: 600, marginBottom: 12 }}>SERVICE</div>
          <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(36px,5vw,64px)", lineHeight: 1.05, marginBottom: 24 }}>
            {service.title}
          </h1>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 18, lineHeight: 1.8, color: "rgba(232,224,240,0.7)", marginBottom: 48, maxWidth: 680 }}>
            {service.full}
          </p>

          <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 24, color: service.accent }}>What's Included</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px,1fr))", gap: 16, marginBottom: 48 }}>
            {service.features.map((f) => (
              <div key={f} style={{
                padding: "18px 22px", borderRadius: 16,
                background: `rgba(${service.color === "#9b5de5" ? "155,93,229" : "123,45,139"},0.08)`,
                border: `1px solid ${service.accent}30`,
                display: "flex", alignItems: "center", gap: 12,
              }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: service.accent, flexShrink: 0, boxShadow: `0 0 8px ${service.accent}` }} />
                <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "rgba(232,224,240,0.85)" }}>{f}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button onClick={onQuote} style={{
              background: `linear-gradient(135deg, ${service.color}, ${service.accent})`,
              border: "none", color: "#fff", padding: "14px 32px", borderRadius: 50,
              fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 15, cursor: "pointer",
              transition: "all 0.3s ease",
            }}>Get a Quote →</button>
            <button onClick={onBack} style={{ background: "transparent", border: "1px solid rgba(155,93,229,0.3)", color: "#c77dff", padding: "14px 28px", borderRadius: 50, fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 15, cursor: "pointer" }}>
              ← All Services
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function WorksPage({ works, onBack, openWork }) {
  const [filter, setFilter] = useState("All");
const categories = ["All", ...new Set(works.map(w => w.category))];
  const filtered = filter === "All" ? works : works.filter(w => w.category === filter);
  const [ref, inView] = useInView(0.05);

  return (
    <div style={{ minHeight: "100vh", paddingTop: 100, padding: "120px 5% 80px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }} ref={ref}>
        <button onClick={onBack} style={{
          background: "rgba(155,93,229,0.1)", border: "1px solid rgba(155,93,229,0.3)",
          color: "#c77dff", padding: "10px 20px", borderRadius: 50, cursor: "pointer",
          fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13,
          marginBottom: 48, display: "flex", alignItems: "center", gap: 8,
        }}>← Back</button>

        <div style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(30px)", transition: "all 0.7s ease" }}>
          <div style={{ fontSize: 12, color: "#c77dff", letterSpacing: "0.2em", fontWeight: 600, marginBottom: 16 }}>PORTFOLIO</div>
          <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(36px,5vw,64px)", lineHeight: 1.05, marginBottom: 48 }}>
            Our <span style={{ color: "#c77dff" }}>Works</span>
          </h1>

          {/* Filters */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 48 }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)} style={{
                padding: "8px 20px", borderRadius: 50, cursor: "pointer",
                fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13,
                border: "1px solid rgba(155,93,229,0.3)",
                background: filter === cat ? "linear-gradient(135deg,#7b2d8b,#9b5de5)" : "rgba(155,93,229,0.05)",
                color: filter === cat ? "#fff" : "rgba(232,224,240,0.6)",
                transition: "all 0.3s ease",
              }}>{cat}</button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px,1fr))", gap: 24, justifyContent: "center" }}>
            {filtered.map((work, i) => (
              <div key={work.id || work.title} onClick={() => openWork(work)} style={{
                borderRadius: 24, overflow: "hidden",
                border: "1px solid rgba(155,93,229,0.15)",
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(30px)",
                transition: `all 0.6s ease ${i * 0.08}s`,
                background: "rgba(255,255,255,0.02)",
                cursor: "pointer",
              }}>
                <div style={{ height: 200, background: work.thumbnail ? `url(${work.thumbnail}) center/cover` : (work.bg || "linear-gradient(135deg,#7b2d8b,#311b92)"), position: "relative", overflow: "hidden" }}>
                  {!work.thumbnail && (
                    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {Array.from({ length: 4 }).map((_, j) => (
                        <div key={j} style={{ position: "absolute", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.1)", width: (j + 1) * 60, height: (j + 1) * 60 }} />
                      ))}
                    </div>
                  )}
                  <div style={{ position: "absolute", top: 16, right: 16 }}>
                    <span style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 20, padding: "4px 12px", fontSize: 11, color: "rgba(255,255,255,0.8)", fontFamily: "'Poppins',sans-serif", fontWeight: 600 }}>{work.category}</span>
                  </div>
                </div>
                <div style={{ padding: "24px 28px" }}>
                  <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 8 }}>{work.title}</h3>
                  <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "rgba(232,224,240,0.55)", lineHeight: 1.6, marginBottom: 16 }}>{work.desc}</p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {work.tags && work.tags.map(t => (
                      <span key={t} style={{ padding: "3px 10px", borderRadius: 20, border: "1px solid rgba(155,93,229,0.25)", fontSize: 11, color: "rgba(199,125,255,0.7)", fontFamily: "'Poppins',sans-serif" }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutPage({ onBack }) {
  const [ref, inView] = useInView(0.1);
  const team = [
    { name: "Madhan Kumar", role: "Founder & Creative Director", initials: "MK", color: "#9b5de5" },
    { name: "Ananya Rao", role: "Lead Motion Designer", initials: "AR", color: "#e040fb" },
    { name: "Vikram Nair", role: "Senior Web Developer", initials: "VN", color: "#7c4dff" },
    { name: "Deepa Krishnan", role: "Brand Strategist", initials: "DK", color: "#d500f9" },
  ];
  return (
    <div style={{ minHeight: "100vh", padding: "120px 5% 80px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }} ref={ref}>
        <button onClick={onBack} style={{
          background: "rgba(155,93,229,0.1)", border: "1px solid rgba(155,93,229,0.3)",
          color: "#c77dff", padding: "10px 20px", borderRadius: 50, cursor: "pointer",
          fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13,
          marginBottom: 48, display: "flex", alignItems: "center", gap: 8,
        }}>← Back</button>

        <div style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(30px)", transition: "all 0.7s ease", textAlign: "center" }}>
          <div style={{ fontSize: 12, color: "#c77dff", letterSpacing: "0.2em", fontWeight: 600, marginBottom: 16 }}>OUR STORY</div>
          <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(36px,5vw,64px)", lineHeight: 1.05, marginBottom: 32 }}>
            Bangalore's <span style={{ color: "#c77dff" }}>Creative Powerhouse</span>
          </h1>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 18, lineHeight: 1.8, color: "rgba(232,224,240,0.7)", marginBottom: 24, maxWidth: 700, margin: "0 auto 24px" }}>
            Visualfry Studio was born in 2016 from a single obsession: make Bangalore brands impossible to ignore. What started as a two-person design studio has grown into a full-service creative agency trusted by 300+ clients across India.
          </p>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 17, lineHeight: 1.8, color: "rgba(232,224,240,0.6)", marginBottom: 64, maxWidth: 700, margin: "0 auto 64px" }}>
            We operate at the intersection of strategy and creativity — we don't just make things look good, we make them work. From a fintech startup's first logo to a legacy brand's digital transformation, we show up with the same obsessive attention to detail.
          </p>


          <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 28, marginBottom: 32, color: "#c77dff", textAlign: "center" }}>Meet the Team</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px,1fr))", gap: 20, marginBottom: 72, justifyContent: "center" }}>
            {team.map((member) => (
              <div key={member.name} style={{ padding: "32px 24px", borderRadius: 24, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(155,93,229,0.15)", textAlign: "center" }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: `linear-gradient(135deg, ${member.color}40, ${member.color}20)`, border: `2px solid ${member.color}50`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: 22, color: member.color }}>
                  {member.initials}
                </div>
                <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{member.name}</div>
                <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: "rgba(232,224,240,0.45)" }}>{member.role}</div>
              </div>
            ))}
          </div>


          <div style={{ padding: "48px", borderRadius: 28, background: "linear-gradient(135deg, rgba(123,45,139,0.15), rgba(93,35,181,0.1))", border: "1px solid rgba(155,93,229,0.2)", textAlign: "center" }}>
            <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, marginBottom: 16 }}>Our Values</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))", gap: 24, justifyContent: "center" }}>
              {[["🎯 Purposeful", "Every design decision serves a goal."], ["⚡ Relentless", "We iterate until it's extraordinary."], ["🤝 Honest", "Transparent process, zero surprises."], ["🚀 Ambitious", "We dream big and execute bigger."]].map(([title, desc]) => (
                <div key={title} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 15, marginBottom: 6, color: "#c77dff" }}>{title}</div>
                  <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "rgba(232,224,240,0.55)", lineHeight: 1.6 }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function GetQuotePage({ onBack, preselectedService }) {
  const [ref, inView] = useInView(0.05);
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "",
    service: preselectedService || "",
    budget: "", timeline: "", description: "", hearAbout: "",
  });

  const serviceOptions = ["Web Design", "Graphic Design", "Podcast", "Visual Effects", "Video Production", "Motion Graphics", "Multiple Services"];
  const budgetOptions = ["Under ₹25,000", "₹25,000 – ₹75,000", "₹75,000 – ₹2,00,000", "₹2,00,000 – ₹5,00,000", "₹5,00,000+", "Let's discuss"];
  const timelineOptions = ["ASAP (< 2 weeks)", "1 Month", "2–3 Months", "3–6 Months", "Flexible"];
  const hearOptions = ["Google Search", "Instagram", "LinkedIn", "Referral", "Event / Conference", "Other"];

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const inputStyle = {
    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(155,93,229,0.25)",
    borderRadius: 14, padding: "14px 18px", color: "#e8e0f0",
    fontFamily: "'Poppins',sans-serif", fontSize: 15, width: "100%", outline: "none",
    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
  };
  const labelStyle = { fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "rgba(232,224,240,0.55)", marginBottom: 8, display: "block", letterSpacing: "0.04em" };
  const chipStyle = (active) => ({
    padding: "10px 20px", borderRadius: 50, cursor: "pointer",
    fontFamily: "'Poppins',sans-serif", fontWeight: 500, fontSize: 14,
    border: `1px solid ${active ? "#c77dff" : "rgba(155,93,229,0.25)"}`,
    background: active ? "rgba(199,125,255,0.15)" : "rgba(255,255,255,0.02)",
    color: active ? "#c77dff" : "rgba(232,224,240,0.6)",
    transition: "all 0.25s ease",
  });

  const steps = ["Your Details", "Project Info", "Budget & Timeline"];

  return (
    <div style={{ minHeight: "100vh", padding: "110px 5% 80px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 780, margin: "0 auto" }} ref={ref}>

        <button onClick={onBack} style={{
          background: "rgba(155,93,229,0.1)", border: "1px solid rgba(155,93,229,0.3)",
          color: "#c77dff", padding: "10px 20px", borderRadius: 50, cursor: "pointer",
          fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 13,
          marginBottom: 48, display: "inline-flex", alignItems: "center", gap: 8,
        }}>← Back</button>

        {submitted ? (
          <div style={{ textAlign: "center", padding: "60px 0", opacity: inView ? 1 : 0, transition: "all 0.7s ease" }}>
            <div style={{ fontSize: 80, marginBottom: 24 }}>🎉</div>
            <div style={{ fontSize: 12, color: "#c77dff", letterSpacing: "0.2em", fontWeight: 600, marginBottom: 16 }}>QUOTE REQUEST SENT</div>
            <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(28px,5vw,48px)", lineHeight: 1.1, marginBottom: 20 }}>
              We'll be in touch <span style={{ color: "#c77dff" }}>within 24 hours!</span>
            </h2>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, color: "rgba(232,224,240,0.6)", lineHeight: 1.7, maxWidth: 500, margin: "0 auto 40px" }}>
              Your quote request has been received. Our team will review your requirements and come back to you with a tailored proposal.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={onBack}>Back to Home</button>
              <button onClick={() => { setSubmitted(false); setStep(1); setForm({ name:"",email:"",phone:"",company:"",service:preselectedService||"",budget:"",timeline:"",description:"",hearAbout:"" }); }}
                style={{ background: "transparent", border: "1px solid rgba(155,93,229,0.4)", color: "#c77dff", padding: "14px 28px", borderRadius: 50, fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
                Submit Another
              </button>
            </div>
          </div>
        ) : (
          <div style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(30px)", transition: "all 0.7s ease" }}>
            {/* Header */}
            <div style={{ marginBottom: 48 }}>
              <div style={{ fontSize: 12, color: "#c77dff", letterSpacing: "0.2em", fontWeight: 600, marginBottom: 14 }}>GET A QUOTE</div>
              <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: "clamp(32px,5vw,56px)", lineHeight: 1.05, marginBottom: 16 }}>
                Let's Price Your <span style={{ background: "linear-gradient(135deg,#c77dff,#e040fb)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Project</span>
              </h1>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, color: "rgba(232,224,240,0.55)", lineHeight: 1.7 }}>
                Fill in a few details and we'll send you a custom quote within 24 hours. No obligations, no spam.
              </p>
            </div>

            {/* Step Indicators */}
            <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 48 }}>
              {steps.map((s, i) => (
                <div key={s} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : "none" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: i < step ? "pointer" : "default" }} onClick={() => i < step && setStep(i + 1)}>
                    <div style={{
                      width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, flexShrink: 0,
                      background: step > i + 1 ? "linear-gradient(135deg,#7b2d8b,#9b5de5)" : step === i + 1 ? "rgba(199,125,255,0.2)" : "rgba(255,255,255,0.04)",
                      border: `2px solid ${step >= i + 1 ? "#c77dff" : "rgba(155,93,229,0.2)"}`,
                      color: step >= i + 1 ? "#c77dff" : "rgba(232,224,240,0.3)",
                      transition: "all 0.4s ease",
                    }}>
                      {step > i + 1 ? "✓" : i + 1}
                    </div>
                    <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600, color: step === i + 1 ? "#c77dff" : step > i + 1 ? "rgba(232,224,240,0.6)" : "rgba(232,224,240,0.3)", whiteSpace: "nowrap" }}>{s}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div style={{ flex: 1, height: 1, background: step > i + 1 ? "rgba(199,125,255,0.5)" : "rgba(155,93,229,0.15)", margin: "0 16px", transition: "background 0.4s ease" }} />
                  )}
                </div>
              ))}
            </div>

            {/* Form Card */}
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(155,93,229,0.2)", borderRadius: 28, padding: "clamp(24px, 5vw, 44px) clamp(20px, 5vw, 48px)", marginBottom: 28 }}>
              {error && (
                <div style={{ padding: "12px 16px", borderRadius: 12, background: "rgba(255,0,0,0.1)", border: "1px solid rgba(255,0,0,0.3)", color: "#ff7b7b", fontSize: 14, fontFamily: "'Poppins',sans-serif", marginBottom: 20, textAlign: "center" }}>
                  {error}
                </div>
              )}

              {/* STEP 1 */}
              {step === 1 && (
                <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                  <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 20, color: "#c77dff", marginBottom: 4 }}>Tell us about yourself</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px,1fr))", gap: 20 }}>
                    <div>
                      <label style={labelStyle}>FULL NAME *</label>
                      <input value={form.name} onChange={e => set("name", e.target.value)} placeholder="Arjun Mehta" style={inputStyle}
                        onFocus={e => { e.target.style.borderColor = "#c77dff"; e.target.style.boxShadow = "0 0 0 3px rgba(199,125,255,0.1)"; }}
                        onBlur={e => { e.target.style.borderColor = "rgba(155,93,229,0.25)"; e.target.style.boxShadow = "none"; }} />
                    </div>
                    <div>
                      <label style={labelStyle}>EMAIL ADDRESS *</label>
                      <input value={form.email} onChange={e => set("email", e.target.value)} placeholder="arjun@company.com" type="email" style={inputStyle}
                        onFocus={e => { e.target.style.borderColor = "#c77dff"; e.target.style.boxShadow = "0 0 0 3px rgba(199,125,255,0.1)"; }}
                        onBlur={e => { e.target.style.borderColor = "rgba(155,93,229,0.25)"; e.target.style.boxShadow = "none"; }} />
                    </div>
                    <div>
                      <label style={labelStyle}>PHONE NUMBER</label>
                      <input value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="+91 98765 43210" type="tel" style={inputStyle}
                        onFocus={e => { e.target.style.borderColor = "#c77dff"; e.target.style.boxShadow = "0 0 0 3px rgba(199,125,255,0.1)"; }}
                        onBlur={e => { e.target.style.borderColor = "rgba(155,93,229,0.25)"; e.target.style.boxShadow = "none"; }} />
                    </div>
                    <div>
                      <label style={labelStyle}>COMPANY / BRAND</label>
                      <input value={form.company} onChange={e => set("company", e.target.value)} placeholder="TechFlow Pvt. Ltd." style={inputStyle}
                        onFocus={e => { e.target.style.borderColor = "#c77dff"; e.target.style.boxShadow = "0 0 0 3px rgba(199,125,255,0.1)"; }}
                        onBlur={e => { e.target.style.borderColor = "rgba(155,93,229,0.25)"; e.target.style.boxShadow = "none"; }} />
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>HOW DID YOU HEAR ABOUT US?</label>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 }}>
                      {hearOptions.map(o => (
                        <button key={o} onClick={() => set("hearAbout", o)} style={chipStyle(form.hearAbout === o)}>{o}</button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                  <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 20, color: "#c77dff", marginBottom: 4 }}>What do you need?</h3>
                  <div>
                    <label style={labelStyle}>SERVICE REQUIRED *</label>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 }}>
                      {serviceOptions.map(o => (
                        <button key={o} onClick={() => set("service", o)} style={chipStyle(form.service === o)}>{o}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>PROJECT DESCRIPTION *</label>
                    <textarea value={form.description} onChange={e => set("description", e.target.value)}
                      placeholder="Tell us about your project — what you're building, your goals, any references or inspiration, and anything else that'll help us understand your vision..."
                      rows={6} style={{ ...inputStyle, resize: "vertical" }}
                      onFocus={e => { e.target.style.borderColor = "#c77dff"; e.target.style.boxShadow = "0 0 0 3px rgba(199,125,255,0.1)"; }}
                      onBlur={e => { e.target.style.borderColor = "rgba(155,93,229,0.25)"; e.target.style.boxShadow = "none"; }} />
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                  <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 20, color: "#c77dff", marginBottom: 4 }}>Budget & Timeline</h3>
                  <div>
                    <label style={labelStyle}>YOUR BUDGET *</label>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 }}>
                      {budgetOptions.map(o => (
                        <button key={o} onClick={() => set("budget", o)} style={chipStyle(form.budget === o)}>{o}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>PREFERRED TIMELINE *</label>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 }}>
                      {timelineOptions.map(o => (
                        <button key={o} onClick={() => set("timeline", o)} style={chipStyle(form.timeline === o)}>{o}</button>
                      ))}
                    </div>
                  </div>

                  {/* Summary */}
                  <div style={{ marginTop: 8, padding: "24px 28px", borderRadius: 18, background: "rgba(155,93,229,0.06)", border: "1px solid rgba(155,93,229,0.2)" }}>
                    <div style={{ fontSize: 12, color: "#c77dff", letterSpacing: "0.15em", fontWeight: 600, marginBottom: 16 }}>QUOTE SUMMARY</div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px,1fr))", gap: 12 }}>
                      {[["Name", form.name || "—"], ["Email", form.email || "—"], ["Service", form.service || "—"], ["Budget", form.budget || "—"], ["Timeline", form.timeline || "—"], ["Company", form.company || "—"]].map(([k, v]) => (
                        <div key={k}>
                          <div style={{ fontSize: 11, color: "rgba(232,224,240,0.4)", marginBottom: 3 }}>{k}</div>
                          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "rgba(232,224,240,0.85)", fontWeight: 500 }}>{v}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button onClick={() => step > 1 ? setStep(s => s - 1) : onBack()}
                style={{ background: "transparent", border: "1px solid rgba(155,93,229,0.3)", color: "rgba(232,224,240,0.6)", padding: "14px 28px", borderRadius: 50, fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 14, cursor: "pointer", transition: "all 0.3s ease" }}
                onMouseOver={e => { e.currentTarget.style.borderColor = "#c77dff"; e.currentTarget.style.color = "#c77dff"; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(155,93,229,0.3)"; e.currentTarget.style.color = "rgba(232,224,240,0.6)"; }}>
                {step === 1 ? "← Cancel" : "← Previous"}
              </button>

              <div style={{ display: "flex", gap: 8 }}>
                {steps.map((_, i) => (
                  <div key={i} style={{ width: i === step - 1 ? 24 : 8, height: 8, borderRadius: 4, background: i < step ? "#c77dff" : "rgba(155,93,229,0.2)", transition: "all 0.3s ease" }} />
                ))}
              </div>

              {step < 3 ? (
                <button className="btn-primary" onClick={() => setStep(s => s + 1)} style={{ fontSize: 15 }}>
                  Next Step →
                </button>
              ) : (
                <button className="btn-primary" onClick={() => {
                  const required = ["name", "email", "service", "budget", "timeline"];
                  const missing = required.filter(k => !form[k]);
                  if (missing.length > 0) {
                    setError("Please fill in all required fields marked with *");
                  } else {
                    setError("");
                    setSubmitted(true);
                  }
                }} style={{ fontSize: 15, background: "linear-gradient(135deg,#7b2d8b,#e040fb)" }}>
                  Submit Quote Request ✦
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ───────────────────────────────────────────────────────────────────

export default function VisualfryStudio() {
  const [page, setPage] = useState("home"); // home | service | works | about | quote | workDetail

  const [works, setWorks] = useState(() => {
    return DEFAULT_WORKS;
  });

  useEffect(() => {
    const fetchWorks = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/works');
        const data = await res.json();
        if (data && data.length > 0) {
          setWorks(data);
        }
      } catch (e) {
        console.error("Failed to fetch works from server", e);
      }
    };
    fetchWorks();
  }, []);

  const [homePreview, setHomePreview] = useState([]);

  useEffect(() => {
    const fetchPreview = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/home-preview');
        const data = await res.json();
        setHomePreview(data);
      } catch (e) {
        console.error("Failed to fetch home preview from server", e);
      }
    };
    fetchPreview();
  }, []);

  const [activeServiceData, setActiveServiceData] = useState(null);

  const [activeWorkData, setActiveWorkData] = useState(null);
  const [quoteService, setQuoteService] = useState("");
  const [activeService, setActiveService] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [sent, setSent] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorActive, setCursorActive] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [heroRef, heroInView] = useInView(0.1);
  const [aboutRef, aboutInView] = useInView(0.15);
  const [servicesRef, servicesInView] = useInView(0.05);
  const [statsRef, statsInView] = useInView(0.2);
  const [testimonialRef, testimonialInView] = useInView(0.2);
  const [contactRef, contactInView] = useInView(0.2);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const onMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [isMobile]);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (page === "home") {
      window.scrollTo(0, 0);
    }
  }, [page]);

  const scrollTo = (id) => {
    if (page !== "home") { setPage("home"); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 100); }
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const openService = (s) => { setActiveServiceData(s); setPage("service"); };
  const openWork = (w) => { setActiveWorkData(w); setPage("workDetail"); };
  const openQuote = (svc = "") => { setQuoteService(svc); setPage("quote"); setMenuOpen(false); };
  const ca = (v) => { setCursorActive(v); };

  const navLinks = [
    { label: "Home", action: () => scrollTo("home") },
    { label: "About", action: () => { setPage("about"); setMenuOpen(false); } },
    { label: "Services", action: () => scrollTo("services") },
    { label: "Our Works", action: () => { setPage("works"); setMenuOpen(false); } },
    { label: "Contact", action: () => scrollTo("contact") },
    { label: "Get a Quote", action: () => openQuote(), highlight: true },
  ];

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", background: "#0a0a0f", color: "#e8e0f0", overflowX: "hidden", minHeight: "100vh", cursor: isMobile ? "auto" : "none", margin: 0, padding: 0, border: 0, outline: 0 }}>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* Custom Cursor — desktop only */}
      {!isMobile && <>
        <div style={{ position: "fixed", left: cursorPos.x - 6, top: cursorPos.y - 6, width: 12, height: 12, borderRadius: "50%", background: "#c77dff", pointerEvents: "none", zIndex: 9999, transform: cursorActive ? "scale(2.5)" : "scale(1)", mixBlendMode: "difference", transition: "transform 0.1s ease" }} />
        <div style={{ position: "fixed", left: cursorPos.x - 24, top: cursorPos.y - 24, width: 48, height: 48, borderRadius: "50%", border: "1px solid rgba(199,125,255,0.4)", pointerEvents: "none", zIndex: 9998, transition: "left 0.12s ease, top 0.12s ease" }} />
      </>}

      <style>{`
        html, body, #root { margin:0; padding:0; border:0; outline:0; background:#0a0a0f; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes float { 0%,100% { transform:translateY(0) rotate(0deg); } 50% { transform:translateY(-18px) rotate(3deg); } }
        @keyframes pulseGlow { 0%,100% { box-shadow:0 0 20px rgba(155,93,229,0.3); } 50% { box-shadow:0 0 60px rgba(155,93,229,0.7); } }
        @keyframes spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
        @keyframes gradientShift { 0%,100% { background-position:0% 50%; } 50% { background-position:100% 50%; } }
        @keyframes slideDown { from { opacity:0; transform:translateY(-20px); } to { opacity:1; transform:translateY(0); } }
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        .nav-link { transition:color 0.3s ease; color:rgba(232,224,240,0.7); text-decoration:none; font-size:14px; font-weight:500; letter-spacing:0.05em; cursor:pointer; background:none; border:none; padding:0; font-family:'Poppins',sans-serif; }
        .nav-link:hover { color:#c77dff; }
        .service-card { transition:all 0.4s cubic-bezier(0.23,1,0.32,1); border:1px solid rgba(155,93,229,0.15); background:rgba(255,255,255,0.02); backdrop-filter:blur(20px); cursor:pointer; }
        .service-card:hover { transform:translateY(-8px) scale(1.02); border-color:rgba(199,125,255,0.5); background:rgba(155,93,229,0.08); }
        .btn-primary { cursor:pointer; background:linear-gradient(135deg,#7b2d8b,#9b5de5); border:none; color:#fff; padding:14px 32px; border-radius:50px; font-family:'Poppins',sans-serif; font-weight:600; font-size:14px; letter-spacing:0.05em; transition:all 0.3s ease; position:relative; overflow:hidden; }
        .btn-primary:hover { transform:scale(1.05); box-shadow:0 0 40px rgba(155,93,229,0.5); }
        .btn-primary::after { content:''; position:absolute; inset:0; background:linear-gradient(135deg,transparent,rgba(255,255,255,0.15),transparent); transform:translateX(-100%); transition:transform 0.5s ease; }
        .btn-primary:hover::after { transform:translateX(100%); }
        .testimonial-dot { cursor:pointer; transition:all 0.3s ease; }
        input, textarea { cursor:text !important; }
      `}</style>

      {/* Ambient Orbs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "10%", left: "15%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(123,45,139,0.15) 0%, transparent 70%)", filter: "blur(40px)" }} />
        <div style={{ position: "absolute", top: "50%", right: "10%", width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(93,35,181,0.12) 0%, transparent 70%)", filter: "blur(40px)" }} />
        <div style={{ position: "absolute", bottom: "20%", left: "30%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(155,93,229,0.1) 0%, transparent 70%)", filter: "blur(40px)" }} />
      </div>

      {/* Grid overlay */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, opacity: 0.03, backgroundImage: "linear-gradient(rgba(155,93,229,1) 1px,transparent 1px),linear-gradient(90deg,rgba(155,93,229,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: isMobile ? "0 5%" : "0 5%",
        height: isMobile ? 70 : 80,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: (scrollY > 50 || menuOpen) ? "rgba(10,10,15,0.97)" : "transparent",
        backdropFilter: (scrollY > 50 || menuOpen) ? "blur(20px)" : "none",
        borderBottom: scrollY > 50 ? "1px solid rgba(155,93,229,0.15)" : "none",
        transition: "all 0.4s ease",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setPage("home")} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setPage("home")}>
          <img src={LOGO_URL} alt="Visualfry" style={{ width: isMobile ? 70 : 85, height: isMobile ? 70 : 85, objectFit: "contain" }} />
        </div>

        {/* Desktop nav */}
        {!isMobile && (
          <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
            {navLinks.map((l) => (
              l.highlight
                ? <button key={l.label} className="btn-primary" onClick={l.action} onMouseEnter={() => ca(true)} onMouseLeave={() => ca(false)} style={{ padding: "10px 22px", fontSize: 13 }}>{l.label} ✦</button>
                : <button key={l.label} className="nav-link" onClick={l.action} onMouseEnter={() => ca(true)} onMouseLeave={() => ca(false)}>{l.label}</button>
            ))}
          </div>
        )}

        {/* Desktop CTA */}
        {!isMobile && (
          <button className="btn-primary" onClick={() => scrollTo("contact")} onMouseEnter={() => ca(true)} onMouseLeave={() => ca(false)} style={{ background: "transparent", border: "1px solid rgba(155,93,229,0.4)", color: "#c77dff" }}
            onMouseOver={e => { e.currentTarget.style.background = "rgba(155,93,229,0.1)"; }}
            onMouseOut={e => { e.currentTarget.style.background = "transparent"; }}>
            📞 Call Now
          </button>
        )}

        {/* Hamburger */}
        {isMobile && (
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", padding: 8, display: "flex", flexDirection: "column", gap: 5 }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{ width: 24, height: 2, background: "#c77dff", borderRadius: 2, transition: "all 0.3s ease", transform: menuOpen && i === 0 ? "rotate(45deg) translate(5px,5px)" : menuOpen && i === 1 ? "scaleX(0)" : menuOpen && i === 2 ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
            ))}
          </button>
        )}
      </nav>

      {/* Mobile Menu */}
      {isMobile && menuOpen && (
        <div style={{ position: "fixed", top: 70, left: 0, right: 0, zIndex: 99, background: "rgba(10,10,15,0.98)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(155,93,229,0.2)", padding: "24px 5% 32px", animation: "slideDown 0.3s ease" }}>
          {navLinks.map((l) => (
            <div key={l.label} onClick={l.action} style={{ padding: "14px 0", borderBottom: "1px solid rgba(155,93,229,0.08)", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: l.highlight ? 700 : 500, fontSize: 16, color: l.highlight ? "#c77dff" : "rgba(232,224,240,0.85)" }}>{l.label}</span>
              {l.highlight && <span style={{ fontSize: 12, color: "#c77dff" }}>✦</span>}
            </div>
          ))}
          <button className="btn-primary" onClick={() => { scrollTo("contact"); setMenuOpen(false); }} style={{ marginTop: 24, width: "100%", fontSize: 15, padding: "14px" }}>
            Call Now →
          </button>
        </div>
      )}

      {/* PAGES */}
      {page === "service" && activeServiceData && (
        <ServiceDetailPage service={activeServiceData} onBack={() => setPage("home")} onQuote={() => openQuote(activeServiceData.title)} />
      )}
      {page === "workDetail" && activeWorkData && (
        <WorkDetailPage work={activeWorkData} onBack={() => setPage("works")} onQuote={() => openQuote(activeWorkData.category)} />
      )}
      {page === "works" && <WorksPage works={works} onBack={() => setPage("home")} openWork={openWork} />}
      {page === "about" && <AboutPage onBack={() => setPage("home")} />}
      {page === "quote" && <GetQuotePage onBack={() => setPage("home")} preselectedService={quoteService} />}

      {/* HOME PAGE */}
      {page === "home" && (
        <>
          {/* HERO */}
          <section id="home" ref={heroRef} style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: isMobile ? "100px 5% 60px" : "120px 5% 80px", position: "relative", zIndex: 1 }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 40 : 60, alignItems: "center" }}>
              {/* Left */}
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(155,93,229,0.1)", border: "1px solid rgba(155,93,229,0.3)", borderRadius: 50, padding: "6px 16px", marginBottom: 28, opacity: heroInView ? 1 : 0, transform: heroInView ? "none" : "translateY(20px)", transition: "all 0.6s ease 0.1s" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#c77dff", animation: "pulseGlow 2s infinite" }} />
                  <span style={{ fontSize: isMobile ? 10 : 12, color: "#c77dff", letterSpacing: "0.1em", fontWeight: 600 }}>BANGALORE'S CREATIVE STUDIO</span>
                </div>

                <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: isMobile ? "clamp(36px,10vw,52px)" : "clamp(42px,5vw,72px)", lineHeight: 1.05, marginBottom: 20, opacity: heroInView ? 1 : 0, transform: heroInView ? "none" : "translateY(40px)", transition: "all 0.7s ease 0.2s" }}>
                  <span style={{ display: "block" }}>Crafting</span>
                  <span style={{ display: "block", background: "linear-gradient(135deg, #c77dff 0%, #9b5de5 40%, #e040fb 100%)", backgroundSize: "200% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "gradientShift 4s ease infinite" }}>Digital Legends</span>
                  <span style={{ display: "block" }}>for Bold Brands</span>
                </h1>

                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: isMobile ? 15 : 17, lineHeight: 1.7, color: "rgba(232,224,240,0.65)", marginBottom: 36, maxWidth: 480, opacity: heroInView ? 1 : 0, transform: heroInView ? "none" : "translateY(30px)", transition: "all 0.7s ease 0.35s" }}>
                  Web Design · Media Production · Animation · Digital Marketing. We turn your vision into visual stories that stop the scroll.
                </p>

                <div style={{ display: "flex", gap: 14, flexWrap: "wrap", opacity: heroInView ? 1 : 0, transform: heroInView ? "none" : "translateY(20px)", transition: "all 0.7s ease 0.5s" }}>
                  <button className="btn-primary" onClick={() => openQuote()} onMouseEnter={() => ca(true)} onMouseLeave={() => ca(false)} style={{ fontSize: isMobile ? 14 : 15 }}>
                    Get a Quote ✦
                  </button>
                  <button onClick={() => scrollTo("services")} onMouseEnter={() => ca(true)} onMouseLeave={() => ca(false)} style={{ background: "transparent", border: "1px solid rgba(155,93,229,0.4)", color: "#c77dff", padding: "14px 28px", borderRadius: 50, fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: isMobile ? 14 : 15, cursor: "pointer", transition: "all 0.3s ease" }}
                    onMouseOver={(e) => { e.target.style.borderColor = "#c77dff"; e.target.style.background = "rgba(155,93,229,0.1)"; }}
                    onMouseOut={(e) => { e.target.style.borderColor = "rgba(155,93,229,0.4)"; e.target.style.background = "transparent"; }}>
                    Explore Services
                  </button>
                  <button onClick={() => { setPage("works"); }} onMouseEnter={() => ca(true)} onMouseLeave={() => ca(false)} style={{ background: "transparent", border: "1px solid rgba(155,93,229,0.25)", color: "rgba(232,224,240,0.55)", padding: "14px 28px", borderRadius: 50, fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: isMobile ? 14 : 15, cursor: "pointer", transition: "all 0.3s ease" }}
                    onMouseOver={(e) => { e.target.style.borderColor = "rgba(155,93,229,0.4)"; e.target.style.color = "#e8e0f0"; }}
                    onMouseOut={(e) => { e.target.style.borderColor = "rgba(155,93,229,0.25)"; e.target.style.color = "rgba(232,224,240,0.55)"; }}>
                    View Our Work
                  </button>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 36, opacity: heroInView ? 1 : 0, transition: "all 0.7s ease 0.65s" }}>
                  {["Web Design", "Graphic Design", "Podcast", "VFX", "Video", "Motion"].map((s, i) => (
                    <span key={s} style={{ padding: "5px 14px", borderRadius: 20, border: "1px solid rgba(155,93,229,0.2)", fontSize: 12, color: "rgba(232,224,240,0.5)", letterSpacing: "0.04em" }}>{s}</span>
                  ))}
                </div>
              </div>

              {/* Right — Hero visual (hidden on mobile) */}
              {!isMobile && (
                <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center", opacity: heroInView ? 1 : 0, transform: heroInView ? "none" : "translateX(60px)", transition: "all 0.9s ease 0.3s" }}>
                  <div style={{ position: "absolute", width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(123,45,139,0.3) 0%, transparent 70%)", filter: "blur(30px)", animation: "pulseGlow 3s ease infinite" }} />
                  <div style={{ position: "absolute", width: 340, height: 340, borderRadius: "50%", border: "1px solid rgba(155,93,229,0.2)" }} />
                  <div style={{ position: "absolute", width: 280, height: 280, borderRadius: "50%", border: "1px dashed rgba(199,125,255,0.15)", animation: "spin 20s linear infinite" }} />
                  {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                    <div key={i} style={{ position: "absolute", width: 340, height: 340, animation: `spin ${12 + i * 2}s linear infinite`, display: "flex", alignItems: "flex-start", justifyContent: "center", transform: `rotate(${deg}deg)` }}>
                      <div style={{ width: i % 2 === 0 ? 8 : 5, height: i % 2 === 0 ? 8 : 5, borderRadius: "50%", background: i % 2 === 0 ? "#c77dff" : "#9b5de5", marginTop: -4, boxShadow: `0 0 10px ${i % 2 === 0 ? "#c77dff" : "#9b5de5"}` }} />
                    </div>
                  ))}
                  <div style={{ width: 180, height: 180, borderRadius: "50%", background: "linear-gradient(135deg, rgba(123,45,139,0.4), rgba(93,35,181,0.4))", border: "1px solid rgba(199,125,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center", animation: "float 6s ease-in-out infinite", position: "relative", zIndex: 2, backdropFilter: "blur(20px)" }}>
                    <img src={LOGO_URL} alt="Visualfry" style={{ width: 120, height: 120, objectFit: "contain" }} />
                  </div>
                  {[{ text: "Web Design", deg: 0, r: 200 }, { text: "Animation", deg: 72, r: 190 }, { text: "Podcast", deg: 144, r: 200 }, { text: "VFX", deg: 216, r: 190 }, { text: "Motion", deg: 288, r: 200 }].map(({ text, deg, r }) => {
                    const rad = (deg * Math.PI) / 180;
                    return (
                      <div key={text} style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(calc(-50% + ${Math.cos(rad) * r}px), calc(-50% + ${Math.sin(rad) * r}px))`, background: "rgba(10,10,15,0.8)", backdropFilter: "blur(10px)", border: "1px solid rgba(155,93,229,0.4)", borderRadius: 20, padding: "5px 12px", fontSize: 11, color: "#c77dff", fontWeight: 600, letterSpacing: "0.05em", whiteSpace: "nowrap" }}>
                        {text}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, animation: "fadeIn 1s ease 1.5s both" }}>
              <div style={{ fontSize: 11, color: "rgba(199,125,255,0.5)", letterSpacing: "0.15em" }}>SCROLL</div>
              <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, rgba(199,125,255,0.5), transparent)", animation: "float 2s ease-in-out infinite" }} />
            </div>
          </section>

          {/* ABOUT PREVIEW */}
          <section id="about" ref={aboutRef} style={{ padding: isMobile ? "60px 5%" : "100px 5%", position: "relative", zIndex: 1 }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 40 : 80, alignItems: "center" }}>
              {/* Left visual */}
              {!isMobile && (
                <div style={{ position: "relative", opacity: aboutInView ? 1 : 0, transform: aboutInView ? "none" : "translateX(-50px)", transition: "all 0.8s ease" }}>
                  <div style={{ width: "100%", aspectRatio: "1", background: "linear-gradient(135deg, rgba(123,45,139,0.2), rgba(93,35,181,0.1))", borderRadius: 32, border: "1px solid rgba(155,93,229,0.2)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                    <img src={LOGO_URL} alt="Visualfry" style={{ width: "70%", objectFit: "contain", animation: "float 6s ease-in-out infinite", filter: "drop-shadow(0 0 40px rgba(155,93,229,0.5))" }} />
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} style={{ position: "absolute", top: i < 2 ? 16 : "auto", bottom: i >= 2 ? 16 : "auto", left: i % 2 === 0 ? 16 : "auto", right: i % 2 === 1 ? 16 : "auto", width: 20, height: 20, borderTop: i < 2 ? "2px solid rgba(199,125,255,0.4)" : "none", borderBottom: i >= 2 ? "2px solid rgba(199,125,255,0.4)" : "none", borderLeft: i % 2 === 0 ? "2px solid rgba(199,125,255,0.4)" : "none", borderRight: i % 2 === 1 ? "2px solid rgba(199,125,255,0.4)" : "none" }} />
                    ))}
                  </div>
                  <div style={{ position: "absolute", bottom: -20, right: -20, background: "rgba(10,10,15,0.9)", backdropFilter: "blur(20px)", border: "1px solid rgba(155,93,229,0.3)", borderRadius: 20, padding: "20px 28px" }}>
                    <div style={{ fontSize: 32, fontWeight: 800, color: "#c77dff", lineHeight: 1 }}>13+</div>
                    <div style={{ fontSize: 12, color: "rgba(232,224,240,0.5)", marginTop: 4 }}>Years of Excellence</div>
                  </div>
                </div>
              )}

              <div style={{ opacity: aboutInView ? 1 : 0, transform: aboutInView ? "none" : "translateX(50px)", transition: "all 0.8s ease 0.2s" }}>
                <div style={{ fontSize: 12, color: "#c77dff", letterSpacing: "0.2em", fontWeight: 600, marginBottom: 16 }}>ABOUT US</div>
                <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: isMobile ? "clamp(28px,8vw,42px)" : "clamp(32px,3.5vw,52px)", lineHeight: 1.1, marginBottom: 20 }}>
                  We Are Bangalore's <span style={{ color: "#c77dff" }}>Creative Powerhouse</span>
                </h2>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, lineHeight: 1.8, color: "rgba(232,224,240,0.65)", marginBottom: 20 }}>
                  Visualfry Studio is a creative digital agency built for brands that dare to stand out. From Bangalore, we serve clients across India and beyond — delivering web design, media production, animation, and digital marketing that actually moves the needle.
                </p>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, lineHeight: 1.8, color: "rgba(232,224,240,0.65)", marginBottom: 28 }}>
                  Every pixel we place, every frame we animate, every campaign we run is engineered for one purpose: your growth.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
                  {["Full-service creative under one roof", "Strategy-first, aesthetics always", "On-time delivery, every time"].map((item) => (
                    <div key={item} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(155,93,229,0.2)", border: "1px solid #9b5de5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <span style={{ fontSize: 10, color: "#c77dff" }}>✓</span>
                      </div>
                      <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "rgba(232,224,240,0.8)" }}>{item}</span>
                    </div>
                  ))}
                </div>
                <button className="btn-primary" onClick={() => setPage("about")} onMouseEnter={() => ca(true)} onMouseLeave={() => ca(false)}>
                  Meet the Team →
                </button>
              </div>
            </div>
          </section>

          {/* SERVICES */}
          <section id="services" ref={servicesRef} style={{ padding: isMobile ? "60px 5%" : "100px 5%", position: "relative", zIndex: 1 }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: isMobile ? 40 : 72 }}>
                <div style={{ fontSize: 12, color: "#c77dff", letterSpacing: "0.2em", fontWeight: 600, marginBottom: 16, opacity: servicesInView ? 1 : 0, transition: "all 0.6s ease" }}>PROFESSIONAL SERVICES</div>
                <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: isMobile ? "clamp(28px,8vw,44px)" : "clamp(36px,5vw,64px)", lineHeight: 1.05, opacity: servicesInView ? 1 : 0, transform: servicesInView ? "none" : "translateY(30px)", transition: "all 0.7s ease 0.1s" }}>
                  What We <span style={{ color: "#c77dff" }}>Create</span>
                </h2>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: isMobile ? 16 : 24 }}>
                {services.map((s, i) => (
                  <div key={s.id} className="service-card"
                    onMouseEnter={() => { setActiveService(s.id); ca(true); }}
                    onMouseLeave={() => { setActiveService(null); ca(false); }}
                    onClick={() => openService(s)}
                    style={{ padding: isMobile ? "28px 24px" : "36px 32px", borderRadius: 24, opacity: servicesInView ? 1 : 0, transform: servicesInView ? "none" : "translateY(40px)", transition: `all 0.6s ease ${0.1 + i * 0.08}s`, position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 30% 50%, ${s.color}20, transparent 70%)`, opacity: activeService === s.id ? 1 : 0, transition: "opacity 0.4s ease" }} />
                    <div style={{ fontSize: 40, marginBottom: 16, lineHeight: 1, filter: activeService === s.id ? `drop-shadow(0 0 12px ${s.accent})` : "none", transition: "filter 0.4s ease", transform: activeService === s.id ? "scale(1.1) translateY(-4px)" : "none" }}>{s.icon}</div>
                    <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 10, color: activeService === s.id ? s.accent : "#e8e0f0", transition: "color 0.3s ease" }}>{s.title}</h3>
                    <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, lineHeight: 1.7, color: "rgba(232,224,240,0.55)" }}>{s.desc}</p>
                    <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8, color: s.accent, fontSize: 13, fontWeight: 600, letterSpacing: "0.05em", opacity: activeService === s.id ? 1 : 0.4, transform: activeService === s.id ? "none" : "translateX(-10px)", transition: "all 0.3s ease" }}>
                      Learn more <span>→</span>
                    </div>
                    <div style={{ position: "absolute", inset: 0, borderRadius: 24, boxShadow: activeService === s.id ? `inset 0 0 0 1px ${s.accent}50` : "none", transition: "box-shadow 0.4s ease", pointerEvents: "none" }} />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* STATS */}
          <section ref={statsRef} style={{ padding: isMobile ? "48px 5%" : "80px 5%", position: "relative", zIndex: 1 }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <div style={{ background: "linear-gradient(135deg, rgba(123,45,139,0.15), rgba(93,35,181,0.1))", border: "1px solid rgba(155,93,229,0.2)", borderRadius: 32, padding: isMobile ? "40px 24px" : "60px 80px", display: "grid", gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)", gap: isMobile ? 32 : 40, position: "relative", overflow: "hidden" }}>
                {stats.map((s, i) => (
                  <div key={s.label} style={{ textAlign: "center", opacity: statsInView ? 1 : 0, transform: statsInView ? "none" : "translateY(30px)", transition: `all 0.6s ease ${i * 0.1}s` }}>
                    <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: isMobile ? 40 : 52, lineHeight: 1, color: "#c77dff" }}>
                      <AnimatedCounter value={s.value} trigger={statsInView} />
                    </div>
                    <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "rgba(232,224,240,0.5)", marginTop: 8, letterSpacing: "0.05em" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* WORKS PREVIEW */}
          <section id="our-works" style={{ padding: isMobile ? "60px 5%" : "100px 5%", position: "relative", zIndex: 1 }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: isMobile ? 36 : 60 }}>
                <div style={{ fontSize: 12, color: "#c77dff", letterSpacing: "0.2em", fontWeight: 600, marginBottom: 16 }}>OUR WORKS</div>
                <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: isMobile ? "clamp(28px,8vw,44px)" : "clamp(32px,4vw,56px)", lineHeight: 1.1, marginBottom: 12 }}>
                  Crafted with <span style={{ color: "#c77dff" }}>Obsession</span>
                </h2>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "rgba(232,224,240,0.5)" }}>A selection of our finest work across disciplines.</p>
              </div>

              {isMobile ? (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {homePreview.length > 0 ? (
                  homePreview.map((item, i) => (
                    <div key={i} onClick={() => setPage("works")} style={{ borderRadius: 16, overflow: "hidden", cursor: "pointer" }}>
                      <div style={{ height: 120, background: item.url ? `url(${item.url}) center/cover` : "linear-gradient(135deg,#7b2d8b,#311b92)", display: "flex", alignItems: "flex-end", padding: 12, position: "relative" }}>
                        <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 12, color: "rgba(255,255,255,0.9)", position: "relative", zIndex: 1 }}>{item.label}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  works.slice(0, 4).map((work) => (
                    <div key={work.title} onClick={() => setPage("works")} style={{ borderRadius: 16, overflow: "hidden", cursor: "pointer" }}>
                      <div style={{ height: 120, background: work.bg || "linear-gradient(135deg,#7b2d8b,#311b92)", display: "flex", alignItems: "flex-end", padding: 12, position: "relative" }}>
                        <div style={{ position: "absolute", inset: 0, opacity: 0.1 }}>
                          {Array.from({ length: 3 }).map((_, j) => (
                            <div key={j} style={{ position: "absolute", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.3)", width: (j + 1) * 50, height: (j + 1) * 50, top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
                          ))}
                        </div>
                        <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 12, color: "rgba(255,255,255,0.9)", position: "relative", zIndex: 1 }}>{work.category}</div>
                      </div>
                    </div>
                  ))
                )}
                </div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "240px 240px", gap: 16 }}>
                  {homePreview.length > 0 ? (
                    homePreview.map((item, i) => {
                      const spans = [
                        { span: "1/2", rowSpan: "1/3" },
                        { span: "2/3", rowSpan: "1/2" },
                        { span: "3/4", rowSpan: "1/2" },
                        { span: "2/4", rowSpan: "2/3" },
                      ];
                      const s = spans[i % spans.length];
                      return (
                        <div key={i} onClick={() => setPage("works")} onMouseEnter={() => ca(true)} onMouseLeave={() => ca(false)}
                          style={{ gridColumn: s.span, gridRow: s.rowSpan, background: item.url ? `url(${item.url}) center/cover` : "linear-gradient(135deg,#7b2d8b,#311b92)", borderRadius: 20, display: "flex", alignItems: "flex-end", padding: 24, position: "relative", overflow: "hidden", cursor: "pointer", transition: "transform 0.4s ease" }}
                          onMouseOver={(e) => e.currentTarget.style.transform = "scale(0.98)"}
                          onMouseOut={(e) => e.currentTarget.style.transform = "none"}>
                          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }} />
                          <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, color: "rgba(255,255,255,0.9)", position: "relative", zIndex: 1 }}>{item.label}</div>
                        </div>
                      );
                    })
                  ) : (
                    [
                      { label: "Brand Identity", bg: "linear-gradient(135deg,#7b2d8b,#311b92)", span: "1/2", rowSpan: "1/3" },
                      { label: "Web Design", bg: "linear-gradient(135deg,#4527a0,#6a1b9a)", span: "2/3", rowSpan: "1/2" },
                      { label: "Motion", bg: "linear-gradient(135deg,#5e35b1,#7b2d8b)", span: "3/4", rowSpan: "1/2" },
                      { label: "Video", bg: "linear-gradient(135deg,#311b92,#4527a0)", span: "2/4", rowSpan: "2/3" },
                    ].map((item, i) => (
                      <div key={i} onClick={() => setPage("works")} onMouseEnter={() => ca(true)} onMouseLeave={() => ca(false)}
                        style={{ gridColumn: item.span, gridRow: item.rowSpan, background: item.bg, borderRadius: 20, display: "flex", alignItems: "flex-end", padding: 24, position: "relative", overflow: "hidden", cursor: "pointer", transition: "transform 0.4s ease" }}
                        onMouseOver={(e) => e.currentTarget.style.transform = "scale(0.98)"}
                        onMouseOut={(e) => e.currentTarget.style.transform = "none"}>
                        <div style={{ position: "absolute", inset: 0, opacity: 0.1 }}>
                          {Array.from({ length: 5 }).map((_, j) => (
                            <div key={j} style={{ position: "absolute", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.3)", width: (j + 1) * 80, height: (j + 1) * 80, top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
                          ))}
                        </div>
                        <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 18, color: "rgba(255,255,255,0.9)", position: "relative", zIndex: 1 }}>{item.label}</div>
                      </div>
                    ))
                  )}
                </div>
              )}

              <div style={{ textAlign: "center", marginTop: 40 }}>
                <button className="btn-primary" onClick={() => setPage("works")} onMouseEnter={() => ca(true)} onMouseLeave={() => ca(false)}>
                  View All Works →
                </button>
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section ref={testimonialRef} style={{ padding: isMobile ? "60px 5%" : "100px 5%", position: "relative", zIndex: 1 }}>
            <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
              <div style={{ fontSize: 12, color: "#c77dff", letterSpacing: "0.2em", fontWeight: 600, marginBottom: 16 }}>TESTIMONIALS</div>
              <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: isMobile ? "clamp(24px,7vw,38px)" : "clamp(28px,3.5vw,48px)", marginBottom: isMobile ? 36 : 60, lineHeight: 1.1 }}>
                What Our Happy Clients <span style={{ color: "#c77dff" }}>Say</span>
              </h2>

              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(155,93,229,0.2)", borderRadius: 32, padding: isMobile ? "36px 28px" : "60px 80px", position: "relative", overflow: "hidden", opacity: testimonialInView ? 1 : 0, transform: testimonialInView ? "none" : "translateY(40px)", transition: "all 0.8s ease" }}>
                <div style={{ fontSize: 64, color: "rgba(155,93,229,0.15)", lineHeight: 0.5, marginBottom: 24, fontFamily: "Georgia" }}>"</div>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: isMobile ? 16 : 20, lineHeight: 1.7, color: "rgba(232,224,240,0.85)", marginBottom: 36, minHeight: isMobile ? 60 : 80, transition: "all 0.5s ease" }}>
                  {testimonials[activeTestimonial].text}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,#7b2d8b,#9b5de5)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 14, flexShrink: 0 }}>{testimonials[activeTestimonial].initials}</div>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 15, color: "#e8e0f0" }}>{testimonials[activeTestimonial].name}</div>
                    <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "rgba(232,224,240,0.5)" }}>{testimonials[activeTestimonial].role}</div>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 32 }}>
                  {testimonials.map((_, i) => (
                    <div key={i} className="testimonial-dot" onClick={() => setActiveTestimonial(i)} style={{ width: i === activeTestimonial ? 24 : 8, height: 8, borderRadius: 4, background: i === activeTestimonial ? "#c77dff" : "rgba(155,93,229,0.3)", transition: "all 0.3s ease" }} role="button" aria-label={`Go to testimonial ${i + 1}`} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setActiveTestimonial(i)} />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" ref={contactRef} style={{ padding: isMobile ? "60px 5% 60px" : "100px 5% 80px", position: "relative", zIndex: 1 }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 40 : 80, alignItems: "center" }}>
              <div style={{ opacity: contactInView ? 1 : 0, transform: contactInView ? "none" : "translateX(-40px)", transition: "all 0.8s ease" }}>
                <div style={{ fontSize: 12, color: "#c77dff", letterSpacing: "0.2em", fontWeight: 600, marginBottom: 16 }}>GET IN TOUCH</div>
                <h2 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 800, fontSize: isMobile ? "clamp(28px,8vw,44px)" : "clamp(32px,4vw,56px)", lineHeight: 1.1, marginBottom: 20 }}>
                  Let's Build Something <span style={{ color: "#c77dff" }}>Extraordinary</span>
                </h2>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, lineHeight: 1.7, color: "rgba(232,224,240,0.6)", marginBottom: 36 }}>
                  Ready to transform your brand? Drop us a line and let's start creating magic together.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 36 }}>
                  {[{ icon: "📞", label: "Call Us", value: "+91 97315 60306" }, { icon: "✉️", label: "Email", value: "madhan@visualfry.com" }, { icon: "📍", label: "Location", value: "Bangalore, India" }].map((c) => (
                    <div key={c.label} style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                      <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(155,93,229,0.1)", border: "1px solid rgba(155,93,229,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{c.icon}</div>
                      <div>
                        <div style={{ fontSize: 11, color: "rgba(232,224,240,0.4)", letterSpacing: "0.1em", marginBottom: 2 }}>{c.label}</div>
                        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 15, color: "#e8e0f0" }}>{c.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="btn-primary" onClick={() => openQuote()} style={{ fontSize: 15 }}>
                  Get a Free Quote →
                </button>
              </div>

              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(155,93,229,0.2)", borderRadius: 32, padding: isMobile ? "32px 24px" : "48px 44px", opacity: contactInView ? 1 : 0, transform: contactInView ? "none" : "translateX(40px)", transition: "all 0.8s ease 0.2s" }}>
                {sent ? (
                  <div style={{ textAlign: "center", padding: "40px 0" }}>
                    <div style={{ fontSize: 60, marginBottom: 20 }}>✨</div>
                    <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 24, marginBottom: 12 }}>Message Sent!</h3>
                    <p style={{ fontFamily: "'Poppins',sans-serif", color: "rgba(232,224,240,0.6)" }}>We'll get back to you shortly.</p>
                    <button className="btn-primary" onClick={() => setSent(false)} style={{ marginTop: 24 }}>Send Another</button>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <h3 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 22, marginBottom: 4 }}>Quick Contact</h3>
                    {[{ placeholder: "Your Name", type: "text" }, { placeholder: "Your Email", type: "email" }, { placeholder: "Phone Number", type: "tel" }].map((f) => (
                      <input key={f.placeholder} type={f.type} placeholder={f.placeholder}
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(155,93,229,0.2)", borderRadius: 14, padding: "14px 18px", color: "#e8e0f0", fontFamily: "'Poppins',sans-serif", fontSize: 15, width: "100%", outline: "none", transition: "border-color 0.3s ease" }}
                        onFocus={(e) => e.target.style.borderColor = "rgba(199,125,255,0.5)"}
                        onBlur={(e) => e.target.style.borderColor = "rgba(155,93,229,0.2)"} />
                    ))}
                    <textarea placeholder="Tell us about your project..." rows={4}
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(155,93,229,0.2)", borderRadius: 14, padding: "14px 18px", color: "#e8e0f0", fontFamily: "'Poppins',sans-serif", fontSize: 15, resize: "vertical", outline: "none", transition: "border-color 0.3s ease" }}
                      onFocus={(e) => e.target.style.borderColor = "rgba(199,125,255,0.5)"}
                      onBlur={(e) => e.target.style.borderColor = "rgba(155,93,229,0.2)"} />
                    <button className="btn-primary" onMouseEnter={() => ca(true)} onMouseLeave={() => ca(false)} onClick={() => setSent(true)} style={{ width: "100%", fontSize: 15, padding: "16px" }}>
                      Send Message ✦
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer style={{ borderTop: "1px solid rgba(155,93,229,0.15)", padding: isMobile ? "48px 5% 32px" : "48px 5%", position: "relative", zIndex: 1 }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "2fr 1fr 1fr 1fr", gap: isMobile ? 32 : 40 }}>
              <div style={{ gridColumn: isMobile ? "1/-1" : "auto" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                  <img src={LOGO_URL} alt="Visualfry" style={{ width: 80, height: 80, objectFit: "contain" }} />
                </div>
                <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, color: "rgba(232,224,240,0.45)", lineHeight: 1.7, maxWidth: 280, marginBottom: 20 }}>
                  Bangalore's creative digital studio. Crafting digital legends for brands that refuse to be ordinary.
                </p>
                <div style={{ display: "flex", gap: 12 }}>
                  {["f", "in", "ig"].map((s) => (
                    <div key={s} onMouseEnter={() => ca(true)} onMouseLeave={() => ca(false)} style={{ width: 36, height: 36, borderRadius: 10, border: "1px solid rgba(155,93,229,0.25)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 11, color: "rgba(232,224,240,0.5)", transition: "all 0.3s ease" }}
                      onMouseOver={(e) => { e.currentTarget.style.borderColor = "#c77dff"; e.currentTarget.style.color = "#c77dff"; }}
                      onMouseOut={(e) => { e.currentTarget.style.borderColor = "rgba(155,93,229,0.25)"; e.currentTarget.style.color = "rgba(232,224,240,0.5)"; }}>
                      {s}
                    </div>
                  ))}
                </div>
              </div>
              {[
                { title: "Services", links: ["Web Design", "Graphic Design", "Podcast", "Visual Effects", "Video", "Motion"] },
                { title: "Company", links: ["About Us", "Our Work", "Contact"] },
                { title: "Contact", links: ["+91 97315 60306", "madhan@visualfry.com", "Bangalore, India"] },
              ].map((col) => (
                <div key={col.title}>
                  <div style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.1em", marginBottom: 16, color: "#c77dff" }}>{col.title}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {col.links.map((l) => (
                      <span key={l} style={{ fontFamily: "'Poppins',sans-serif", fontSize: 13, color: "rgba(232,224,240,0.45)", cursor: "pointer", transition: "color 0.2s ease" }}
                        onMouseOver={(e) => e.target.style.color = "#e8e0f0"}
                        onMouseOut={(e) => e.target.style.color = "rgba(232,224,240,0.45)"}
                        onClick={() => {
                          let serviceTitle = l;
                          if (l === "Video") serviceTitle = "Video Production";
                          if (l === "Motion") serviceTitle = "Motion Graphics";

                          const service = services.find(s => s.title === serviceTitle);
                          if (service) {
                            openService(service);
                          } else if (l === "About Us") {
                            setPage("about");
                          } else if (l === "Our Work") {
                            setPage("works");
                          } else if (l === "Contact") {
                            scrollTo("contact");
                          }
                        }}>
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ maxWidth: 1200, margin: "32px auto 0", borderTop: "1px solid rgba(155,93,229,0.1)", paddingTop: 20, display: "flex", justifyContent: "center" }}>
              <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: "rgba(232,224,240,0.3)" }}>Copyright © 2026 Visualfrystudio. All rights reserved.</span>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}