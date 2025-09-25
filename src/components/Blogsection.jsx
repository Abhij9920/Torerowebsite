import React from 'react';
import { ArrowRight } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: "Medica pricing & schemes: what to automate",
    slug: "#",
    category: "ERP",
    dateISO: "2025-09-10",
    dateText: "Sep 10, 2025",
    author: "Team Torero",
    summary: "Where rule engines save time, when to use lists, and how to keep finance in sync.",
    image: "https://images.unsplash.com/photo-1545987796-200677ee1011?q=80&w=1400&auto=format&fit=crop",
    featured: true,
    ratio: "16 / 9",
    width: 1400,
    height: 788,
  },
  {
    id: 2,
    title: "Tray→pick→check→pack that scales",
    slug: "#",
    category: "Warehousing",
    dateISO: "2025-09-05",
    dateText: "Sep 5, 2025",
    author: "Ops Studio",
    summary: "Designing routes, zones, and barcode gates to keep error rates near zero.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop",
    featured: true,
    ratio: "16 / 9",
    width: 1600,
    height: 900,
  }
];

const Pill = ({ children, variant = "default" }) => {
  const variants = {
    default: "bg-[#FED7AA] text-[#FF6B35] border-[#FF6B35]/20",
    featured: "bg-[#FF6B35] text-white border-[#FF6B35]/30",
    accent: "bg-white text-[#1E3A8A] border-[#1E3A8A]/20",
  };
  return (
    <span className={`inline-flex items-center px-3 py-1.5 text-xs font-bold border backdrop-blur-sm shadow-sm rounded-full ${variants[variant]}`}>
      {children}
    </span>
  );
};

const ReadMore = ({ href, variant = "default" }) => {
  const variants = {
    default: "bg-[#FF6B35] text-white hover:bg-[#E55B28]",
    inverted: "bg-white text-[#1E3A8A] hover:bg-white/95 border border-[#1E3A8A]/20",
  };
  return (
    <a href={href} className={`inline-flex items-center gap-2 font-bold px-5 py-2.5 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF6B35] ${variants[variant]}`}>
      Read more
      <ArrowRight size={18} />
    </a>
  );
};

const Img = ({ src, alt, ratio = "16 / 9", width = 1600, height = 900, className = "" }) => (
  <div className="relative" style={{ aspectRatio: ratio }}>
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
      loading="lazy"
      decoding="async"
    />
  </div>
);

const FeaturedBlogCard = ({ post, size = "large" }) => {
  const isLarge = size === "large";
  const col = isLarge ? "md:col-span-8" : "md:col-span-4";
  const titleClass = isLarge ? "text-3xl lg:text-4xl" : "text-xl lg:text-2xl";

  return (
    <article className={`group relative overflow-hidden shadow-xl ring-1 ring-black/10 hover:shadow-2xl transition-transform duration-300 rounded-2xl ${col}`}>
      <div className="relative">
        <Img
          src={post.image}
          alt={post.title}
          ratio={post.ratio || (isLarge ? "16 / 9" : "4 / 3")}
          width={post.width}
          height={post.height}
          className="group-hover:scale-[1.03] transition-transform duration-500 rounded-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent rounded-2xl" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A8A]/40 to-[#FF6B35]/20 rounded-2xl" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <Pill variant="featured">{post.category}</Pill>
            <div className="flex items-center gap-2 text-sm text-white/90">
              <time dateTime={post.dateISO}>{post.dateText}</time>
              <span>•</span>
              <span>{post.author}</span>
            </div>
          </div>
          <h3 className={`font-black text-white leading-tight mb-2 ${titleClass}`}>
            {post.title}
          </h3>
          <p className={`text-white/90 mb-5 ${isLarge ? "text-lg max-w-2xl" : "text-base"}`}>
            {post.summary}
          </p>
          <ReadMore href={post.slug} variant="inverted" />
        </div>
      </div>
    </article>
  );
};

const BrandHighlightCard = ({ title, description, category, date, author, href }) => (
  <article className="group relative bg-[#1E3A8A] text-white p-8 shadow-xl ring-1 ring-[#1E3A8A]/20 hover:shadow-2xl transition-transform duration-300 overflow-hidden rounded-2xl">
    <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF6B35]/20 -translate-y-16 translate-x-16 rounded-full" />
    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 translate-y-12 -translate-x-12 rounded-full" />
    <div className="relative z-10">
      <Pill variant="accent">{category}</Pill>
      <h3 className="text-2xl font-black mt-4 mb-2 leading-tight">{title}</h3>
      <p className="text-white/90 mb-5 text-base">{description}</p>
      <div className="flex items-center gap-3 text-sm text-white/85 mb-5">
        <time dateTime={date}>{date}</time>
        <span>•</span>
        <span>{author}</span>
      </div>
      <ReadMore href={href} variant="inverted" />
    </div>
  </article>
);

const Blogsection = () => {
  const featured = posts.filter((p) => p.featured);

  return (
    <section className="relative py-20 lg:py-28">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <header className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-[#FED7AA]/90 backdrop-blur-sm text-[#FF6B35] px-4 py-1.5 text-sm font-bold mb-5 rounded-full shadow-sm">
            <span className="w-2 h-2 bg-[#FF6B35] rounded-full animate-pulse" />
            Latest Insights
          </div>
          <h2 className="text-5xl md:text-6xl font-black tracking-tight text-[#1E3A8A] mb-4">
            Industry <span className="text-[#FF6B35]">Insights</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Playbooks, explainers, and benchmarks across Medica, OnePicker, OneRetail, and OneSalesman.
          </p>
        </header>

        {/* Top row: 2 featured cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {featured[0] && <FeaturedBlogCard post={featured[0]} size="large" />}
          {featured[1] && <FeaturedBlogCard post={featured[1]} size="small" />}
        </div>

        {/* Bottom row: 3 brand highlight cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <BrandHighlightCard
            title="Medica Deep‑dives"
            description="End‑to‑end ERP guides for finance, inventory, pricing and compliance in distribution."
            category="ERP"
            date="2025-09-12"
            author="Team Torero"
            href="#"
          />
          <BrandHighlightCard
            title="Custom Execution Checklists"
            description="Actionable steps for go‑lives, branch rollouts, KPI dashboards, and audits."
            category="Playbook"
            date="2025-09-08"
            author="Ops Studio"
            href="#"
          />
          <BrandHighlightCard
            title="Route planning & schemes"
            description="Smarter assortments, offline order capture, and instant sync to Medica."
            category="Field & Retail"
            date="2025-08-22"
            author="CX Lab"
            href="#"
          />
        </div>

      </div>
    </section>
  );
};

export default Blogsection;
