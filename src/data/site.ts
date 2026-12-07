/**
 * BLUEPRYNT site content. Edit copy, clients, videos and case studies here.
 *
 * Client logos: drop a file named after the client's `slug` into
 * `src/assets/logos/` (e.g. `runwal.svg`, `salaryse.png`). It is picked up
 * automatically; until then the name renders as a styled wordmark.
 *
 * Videos: files live in `public/videos/<slug>.mp4` with an optional poster at
 * `public/videos/<slug>.jpg`. Swap in new footage by replacing the file, or add
 * an entry below. Set `orientation: "landscape"` for 16:9 footage.
 */
import { Bot, Clapperboard, Megaphone, Users, type LucideIcon } from "lucide-react";
import ayushImage from "@/assets/ayush-2.jpg";
import vruttiImage from "@/assets/vrutti-2.png";
import suryodayaImage from "@/assets/pandery-2.jpg";

export type Client = { slug: string; name: string; industry: string };

export const clients: Client[] = [
  { slug: "bereal", name: "BeReal", industry: "Social Media" },
  { slug: "myntra", name: "Myntra", industry: "E-commerce" },
  { slug: "flipkart", name: "Flipkart", industry: "E-commerce" },
  { slug: "runwal", name: "Runwal", industry: "Real Estate" },
  { slug: "sugar-cosmetics", name: "Sugar Cosmetics", industry: "Beauty" },
  { slug: "salaryse", name: "Salaryse", industry: "FinTech" },
  { slug: "zomato", name: "Zomato", industry: "FoodTech" },
  { slug: "suraj-developers", name: "Suraj Developers", industry: "Real Estate" },
  { slug: "whitehat-jr", name: "WhiteHat Jr", industry: "EdTech" },
];

export type Service = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  capabilities: string[];
  outcome: string;
  /** Painterly surface class from index.css. */
  paint: string;
};

export const services: Service[] = [
  {
    id: "ai-video",
    index: "01",
    title: "AI Video Creation",
    tagline: "Scroll-stopping content at the speed of culture",
    description:
      "AI-assisted ad films, UGC-style creatives and motion graphics produced in days, not weeks. Built to be tested, iterated and scaled across every platform.",
    icon: Clapperboard,
    capabilities: ["AI ad films & product videos", "UGC-style creatives", "Motion graphics & kinetic type", "Real-estate walkthroughs", "Reels, Shorts & vertical-first edits", "Creative testing at scale"],
    outcome: "10× more creative variants per campaign",
    paint: "paint-navy",
  },
  {
    id: "influencer",
    index: "02",
    title: "Influencer Marketing",
    tagline: "Creators who actually move the needle",
    description:
      "From nano-creators to marquee names, we match your brand with voices your audience already trusts, then manage briefs, content, rights and reporting end to end.",
    icon: Users,
    capabilities: ["Creator discovery & vetting", "Campaign strategy & briefs", "Content production & approvals", "Whitelisting & paid amplification", "Usage rights management", "Performance reporting"],
    outcome: "Average 380% lift in brand awareness",
    paint: "paint-plum",
  },
  {
    id: "digital",
    index: "03",
    title: "Digital & Performance Marketing",
    tagline: "Every rupee, accounted for",
    description:
      "Full-funnel paid social, search and SEO/AEO, plus conversion-focused websites and landing pages. All of it engineered around one number: your return.",
    icon: Megaphone,
    capabilities: ["Meta, Google & YouTube ads", "SEO & Answer Engine Optimization", "Websites & landing pages", "Conversion rate optimization", "Analytics & attribution", "Social media management"],
    outcome: "Average 300% ROAS increase",
    paint: "paint-forest",
  },
  {
    id: "automation",
    index: "04",
    title: "Automation & AI Agents",
    tagline: "Your operations, on autopilot",
    description:
      "We design and ship AI agents and workflow automations that qualify leads, follow up, report and route work, so your team spends time on what only humans can do.",
    icon: Bot,
    capabilities: ["AI sales & support agents", "Lead capture → CRM workflows", "WhatsApp & email automation", "Reporting dashboards", "Internal ops automation", "Rapid AI prototyping"],
    outcome: "420% gain in operational efficiency",
    paint: "paint-bronze",
  },
];

export type Video = {
  slug: string;
  brand: string;
  clientSlug?: string;
  niche: string;
  title: string;
  description: string;
  /** Tailwind gradient used behind the video while it loads. */
  tint: string;
  orientation?: "portrait" | "landscape";
};

export const videos: Video[] = [
  {
    slug: "runwal",
    brand: "Runwal",
    clientSlug: "runwal",
    niche: "Real Estate",
    title: "Luxury Residences Launch",
    description: "Cinematic launch film for a premium residential project: skyline reveal, amenities and pricing beats.",
    tint: "from-amber-500/40 to-stone-900",
  },
  {
    slug: "salaryse",
    brand: "Salaryse",
    clientSlug: "salaryse",
    niche: "FinTech · Credit Card",
    title: "The Card That Pays You Back",
    description: "Product-led motion piece showcasing card benefits, cashback mechanics and instant approval.",
    tint: "from-violet-500/40 to-indigo-950",
  },
  {
    slug: "bereal",
    brand: "BeReal",
    clientSlug: "bereal",
    niche: "Social Media",
    title: "Time to BeReal",
    description: "Notification-driven social spot built around the two-minute daily moment.",
    tint: "from-zinc-200/30 to-black",
  },
  {
    slug: "myntra",
    brand: "Myntra",
    clientSlug: "myntra",
    niche: "E-commerce · Fashion",
    title: "Sale Season Drop",
    description: "High-energy fashion sale reel with product carousels and countdown urgency.",
    tint: "from-pink-500/40 to-orange-900",
  },
  {
    slug: "suraj-developers",
    brand: "Suraj Developers",
    clientSlug: "suraj-developers",
    niche: "Real Estate",
    title: "Homes Built on Trust",
    description: "Brand film for a legacy developer: heritage, delivered projects and new launches.",
    tint: "from-emerald-500/40 to-teal-950",
  },
  {
    slug: "influencer",
    brand: "Creator Kit",
    niche: "Influencer Motion Graphics",
    title: "Creator Collab Pack",
    description: "Reusable motion-graphic overlays for creator campaigns: handles, stats and CTAs.",
    tint: "from-cyan-400/40 to-blue-950",
  },
];

export type CaseStudy = {
  id: string;
  client: string;
  clientSlug: string;
  category: string;
  title: string;
  description: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  paint: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "bereal",
    client: "BeReal",
    clientSlug: "bereal",
    category: "Social Media",
    title: "BeReal Social Commerce",
    description: "Transformed BeReal's user engagement with strategic influencer partnerships and viral content campaigns.",
    metrics: [
      { label: "Engagement Rate", value: "+340%" },
      { label: "User Growth", value: "2.3M" },
      { label: "Viral Reach", value: "15M+" },
      { label: "Campaign ROAS", value: "4.8x" },
    ],
    tags: ["Influencer Marketing", "Social Strategy", "Content Creation"],
    paint: "paint-dusk",
  },
  {
    id: "myntra",
    client: "Myntra",
    clientSlug: "myntra",
    category: "E-commerce",
    title: "Myntra Fashion Forward",
    description: "Boosted Myntra's seasonal sales with data-driven landing pages and conversion optimization.",
    metrics: [
      { label: "Conversion Rate", value: "+280%" },
      { label: "Revenue Increase", value: "₹45M" },
      { label: "Traffic Growth", value: "+150%" },
      { label: "ROI", value: "12.4x" },
    ],
    tags: ["Landing Pages", "CRO", "Fashion"],
    paint: "paint-plum",
  },
  {
    id: "sugar",
    client: "Sugar Cosmetics",
    clientSlug: "sugar-cosmetics",
    category: "Beauty",
    title: "Sugar Cosmetics Glow-Up",
    description: "Revolutionized Sugar's digital presence with AI-powered personalization and micro-influencer campaigns.",
    metrics: [
      { label: "Sales Growth", value: "+420%" },
      { label: "Brand Awareness", value: "+65%" },
      { label: "Customer LTV", value: "+180%" },
      { label: "Social ROI", value: "8.2x" },
    ],
    tags: ["AI Personalization", "Beauty Tech", "Influencer"],
    paint: "paint-bronze",
  },
  {
    id: "flipkart",
    client: "Flipkart",
    clientSlug: "flipkart",
    category: "E-commerce",
    title: "Flipkart Prime Optimization",
    description: "Enhanced Flipkart's prime membership conversion through behavioral targeting and smart recommendations.",
    metrics: [
      { label: "Prime Signups", value: "+380%" },
      { label: "Cart Value", value: "+220%" },
      { label: "Retention", value: "+95%" },
      { label: "Revenue", value: "₹120M" },
    ],
    tags: ["AI Agents", "Personalization", "E-commerce"],
    paint: "paint-navy",
  },
  {
    id: "zomato",
    client: "Zomato",
    clientSlug: "zomato",
    category: "FoodTech",
    title: "Zomato Delivery Revolution",
    description: "Increased Zomato's delivery orders through hyper-local targeting and real-time optimization campaigns.",
    metrics: [
      { label: "Order Volume", value: "+450%" },
      { label: "New Customers", value: "3.2M" },
      { label: "Delivery Speed", value: "-15min" },
      { label: "Revenue Growth", value: "₹200M" },
    ],
    tags: ["Hyper-local", "Real-time", "Food Tech"],
    paint: "paint-forest",
  },
  {
    id: "whitehat",
    client: "WhiteHat Jr",
    clientSlug: "whitehat-jr",
    category: "EdTech",
    title: "EdTech Platform Scale",
    description: "Scaled WhiteHat Jr's student acquisition through performance marketing and parent-focused campaigns.",
    metrics: [
      { label: "Student Acquisition", value: "+320%" },
      { label: "Course Completion", value: "+85%" },
      { label: "Parent Satisfaction", value: "94%" },
      { label: "Revenue Growth", value: "₹80M" },
    ],
    tags: ["EdTech", "Parent Marketing", "Performance"],
    paint: "paint-ocean",
  },
];

export const stats: { value: number; suffix: string; label: string; decimals?: number }[] = [
  { value: 300, suffix: "%", label: "Average ROAS increase" },
  { value: 150, suffix: "M+", label: "Total impressions" },
  { value: 150, suffix: "+", label: "Campaigns shipped" },
  { value: 98, suffix: "%", label: "Client retention" },
];

export const process = [
  { step: "01", title: "Discover", desc: "We dig into your brand, audience, numbers and competitors until the opportunity is obvious." },
  { step: "02", title: "BLUEPRYNT", desc: "A custom plan across content, creators, media and automation, with targets we sign up to." },
  //​ we sign up to." },
  { step: "03", title: "Build", desc: "Videos produced, creators onboarded, campaigns and automations launched in days." },
  { step: "04", title: "Scale", desc: "Daily optimization against real data. We double down on what works and cut what doesn't." },
];

export const industries = ["E-commerce", "Real Estate", "FinTech", "Social Media", "Beauty", "FoodTech", "EdTech", "SaaS", "HealthTech", "D2C"];

export const industryPlaybooks = [
  {
    name: "Real Estate",
    headline: "Launches that sell out the first phase.",
    body: "Cinematic AI launch films, walkthroughs and lead-gen funnels that route every enquiry to your sales team on WhatsApp within seconds.",
    services: ["AI launch films", "Lead-gen funnels", "WhatsApp automation"],
    clients: ["runwal", "suraj-developers"],
    paint: "paint-bronze",
  },
  {
    name: "FinTech",
    headline: "Explain the product. Earn the trust.",
    body: "Product explainers, creator-led education and performance campaigns tuned for approvals, activations and first transactions, not just installs.",
    services: ["Product explainers", "Creator education", "Activation campaigns"],
    clients: ["salaryse"],
    paint: "paint-indigo",
  },
  {
    name: "E-commerce",
    headline: "Sale seasons that break records.",
    body: "Always-on creative testing, catalogue ads and high-converting landing pages that turn traffic spikes into revenue.",
    services: ["Catalogue & DPA ads", "Landing pages & CRO", "Creative testing"],
    clients: ["myntra", "flipkart"],
    paint: "paint-plum",
  },
  {
    name: "Social & Consumer",
    headline: "Culture-first moments that travel.",
    body: "Creator campaigns and native, trend-speed content built for the feed and measured on reach, engagement and real growth.",
    services: ["Influencer campaigns", "Trend-speed content", "Community growth"],
    clients: ["bereal", "zomato"],
    paint: "paint-dusk",
  },
  {
    name: "Beauty & D2C",
    headline: "From discovery to repeat purchase.",
    body: "Micro-influencer programmes, UGC at scale and retention automations that lift lifetime value, not just first orders.",
    services: ["Micro-influencer programmes", "UGC at scale", "Retention automation"],
    clients: ["sugar-cosmetics"],
    paint: "paint-forest",
  },
  {
    name: "EdTech",
    headline: "Parents convinced. Seats filled.",
    body: "Performance marketing and parent-first storytelling that scale student acquisition while keeping cost per enrolment in check.",
    services: ["Performance marketing", "Parent-first content", "Lead nurturing"],
    clients: ["whitehat-jr"],
    paint: "paint-ocean",
  },
];

export const team = [
  {
    name: "Ayush Singh",
    role: "CEO & Founder",
    bio: "Visionary leader with 8+ years in digital marketing. Ayush architects growth strategies that build lasting success.",
    image: ayushImage,
    linkedin: "https://www.linkedin.com/in/ayushsingh1214/",
  },
  {
    name: "Vrutti Gala",
    role: "Head of Marketing",
    bio: "Creative strategist who transforms brand visions into compelling narratives that resonate with audiences.",
    image: vruttiImage,
    linkedin: "https://www.linkedin.com/in/vrutti-g/",
  },
  {
    name: "Suryodaya Pandey",
    role: "CTO",
    bio: "Technical mastermind who builds the infrastructure that powers our cutting-edge marketing solutions.",
    image: suryodayaImage,
    linkedin: "https://www.linkedin.com/in/suryodaya27/",
  },
];

export const contact = {
  email: "hello@blueprynt.com",
  partnershipsEmail: "partnerships@blueprynt.com",
  phones: ["+91 99202 74862", "+91 70382 96399"],
  city: "Mumbai, India",
  hours: ["Mon – Fri: 9:00 AM – 7:00 PM", "Sat: 10:00 AM – 4:00 PM"],
};

/** Top-of-page announcement. */
export const announcement = { text: "BeReal engagement up 340% with BLUEPRYNT", to: "/work" };
