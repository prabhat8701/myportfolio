"use client";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";
import {
  SiReact, SiFlutter, SiNodedotjs, SiNextdotjs, SiGraphql,
  SiSocketdotio, SiFirebase, SiMongodb, SiPostgresql, SiRedis,
  SiAmazonwebservices, SiDocker, SiStripe, SiGit, SiAlgolia, SiRedux,
  SiGoogleplay
} from "react-icons/si";
import {
  FiPackage, FiGlobe, FiShoppingBag, FiZap, FiSmartphone,
  FiDatabase, FiLayout, FiCloud, FiLayers, FiActivity,
  FiUploadCloud, FiTrendingUp, FiUser, FiAlertTriangle,
  FiHeart, FiCheck, FiTruck, FiShoppingCart, FiMapPin,
  FiHome
} from "react-icons/fi";
import { RiTaxiLine } from "react-icons/ri";

// ─── Data ────────────────────────────────────────────────────────────────────

const stats = [
  { value: "7+", label: "Products Shipped", icon: <FiPackage /> },
  { value: "5+", label: "Domains Conquered", icon: <FiGlobe /> },
  { value: "3", label: "App Stores Live", icon: <FiShoppingBag /> },
  { value: "99+", label: "Lighthouse Score", icon: <FiZap /> },
];

const skillCategories = [
  {
    title: "Mobile Development",
    icon: <FiSmartphone />,
    color: "#06b6d4",
    skills: [
      { name: "React Native", level: 95 },
      { name: "Flutter / Dart", level: 85 },
      { name: "Native Modules", level: 75 },
      { name: "App Store Deployment", level: 90 },
    ],
  },
  {
    title: "Backend Engineering",
    icon: <FiDatabase />,
    color: "#8b5cf6",
    skills: [
      { name: "Node.js / Express", level: 92 },
      { name: "NestJS / GraphQL", level: 85 },
      { name: "REST API Design", level: 95 },
      { name: "Socket.io / WebRTC", level: 80 },
    ],
  },
  {
    title: "Frontend & Web",
    icon: <FiLayout />,
    color: "#10b981",
    skills: [
      { name: "Next.js / React", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 92 },
      { name: "SEO & Web Vitals", level: 88 },
    ],
  },
  {
    title: "Infrastructure",
    icon: <FiCloud />,
    color: "#f59e0b",
    skills: [
      { name: "MongoDB / PostgreSQL", level: 90 },
      { name: "Redis / Caching", level: 80 },
      { name: "AWS (S3, EC2, Lambda)", level: 75 },
      { name: "CI/CD Pipelines", level: 78 },
    ],
  },
];

const toolbox = [
  { name: "React Native", icon: <SiReact />, color: "#61DAFB" },
  { name: "Flutter", icon: <SiFlutter />, color: "#02569B" },
  { name: "Node.js", icon: <SiNodedotjs />, color: "#339933" },
  { name: "Next.js", icon: <SiNextdotjs />, color: "#ffffff" },
  { name: "GraphQL", icon: <SiGraphql />, color: "#E10098" },
  { name: "Socket.io", icon: <SiSocketdotio />, color: "#010101" },
  { name: "Firebase", icon: <SiFirebase />, color: "#FFCA28" },
  { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
  { name: "PostgreSQL", icon: <SiPostgresql />, color: "#4169E1" },
  { name: "Redis", icon: <SiRedis />, color: "#DC382D" },
  { name: "AWS", icon: <SiAmazonwebservices />, color: "#FF9900" },
  { name: "Docker", icon: <SiDocker />, color: "#2496ED" },
  { name: "Stripe", icon: <SiStripe />, color: "#635BFF" },
  { name: "Git", icon: <SiGit />, color: "#F05032" },
  { name: "Algolia", icon: <SiAlgolia />, color: "#003DFF" },
  { name: "Redux", icon: <SiRedux />, color: "#764ABC" },
];

const workflowSteps = [
  {
    phase: "01",
    title: "Architect",
    desc: "Database schema, API contracts, state machines — I design the system before writing a single line.",
    icon: <FiLayers />,
  },
  {
    phase: "02",
    title: "Build",
    desc: "Clean, testable code with proper error handling, role-based guards, and real-time capabilities.",
    icon: <FiZap />,
  },
  {
    phase: "03",
    title: "Ship",
    desc: "CI/CD pipelines, app signing, store submissions, OTA updates. If it's not live, it doesn't count.",
    icon: <FiUploadCloud />,
  },
  {
    phase: "04",
    title: "Scale",
    desc: "Performance monitoring, caching strategies, database indexing, and horizontal scaling.",
    icon: <FiTrendingUp />,
  },
];

const projects = [
  {
    id: "do-it-buddy",
    title: "Do It Buddy",
    subtitle: "Hyperlocal Service Ecosystem",
    category: "Marketplace",
    description:
      "A complete dual-app ecosystem connecting customers with verified service professionals in real time. The platform features a distributed booking engine with role-based access control (Customer, Partner, Admin), intelligent slot management with availability windows, automated dispute resolution workflows, and real-time order tracking via WebSockets. Partners receive push notifications for nearby requests, accept/reject with SLA timers, and track earnings through a dedicated dashboard.",
    challenge: "Distributed state consistency between User & Partner apps during poor network conditions — solved with optimistic UI updates, Redis-backed event queues, and automatic reconciliation on reconnect.",
    features: [
      "Real-time order matching with geo-proximity scoring",
      "Role-based dashboards (User, Partner, Admin)",
      "In-app chat & dispute resolution workflow",
      "Earnings analytics & payout tracking for partners",
      "Background location tracking with battery optimization",
    ],
    // metrics: { users: "2K+", uptime: "99.5%", responseTime: "<200ms" },
    stack: ["React Native", "Node.js", "Socket.io", "MongoDB", "Redis"],
    links: [
      { label: "User App", url: "https://play.google.com/store/apps/details?id=com.anonymous.DoItBuddy", type: "play" },
      { label: "Partner App", url: "https://play.google.com/store/apps/details?id=com.doitbuddy.app", type: "play" },
    ],
    workflow: "marketplace",
    accent: "#06b6d4",
  },
  {
    id: "cabme",
    title: "CabMe",
    subtitle: "Ride State Machine",
    category: "Mobility",
    description:
      "A full-featured ride-hailing platform built on a strict finite state machine architecture. Every ride transitions through clearly defined states (SEARCHING → BIDDING → ACCEPTED → ARRIVED → IN_TRIP → COMPLETED) ensuring data integrity at every step. Fare calculation uses the Haversine formula for real-time distance computation, with surge pricing algorithms during peak hours. Drivers bid on rides, riders compare offers, and the system enforces timeout-based auto-cancellation policies.",
    challenge: "Driver-rider matching latency under 3 seconds and continuous geospatial tracking with minimal battery drain — solved with geohash-based spatial indexing and adaptive GPS polling intervals.",
    features: [
      "Finite state machine with 6 defined ride states",
      "Haversine-based real-time fare calculation",
      "Driver bidding system with auto-timeout",
      "Live map tracking with polyline route rendering",
      "Surge pricing algorithm based on demand density",
    ],
    // metrics: { rides: "500+", accuracy: "99.2%", matchTime: "<3s" },
    stack: ["React Native", "Google Maps SDK", "Redux Saga", "Stripe"],
    links: [
      { label: "Download App", url: "https://play.google.com/store/apps/details?id=com.cabme.india", type: "play" },
    ],
    workflow: "ride_tracking",
    accent: "#f59e0b",
  },
  {
    id: "raktsanjeevani",
    title: "Raktsanjeevani",
    subtitle: "Emergency Blood Network",
    category: "Health Tech",
    description:
      "A life-saving emergency blood donation network that uses geofencing technology to broadcast urgent blood requests to eligible donors within a configurable radius. When a hospital or patient creates an emergency request, the system filters the entire donor database by blood group compatibility (including Rh factor), geographic proximity via GeoFire queries, and last-donation cooldown periods. Matched donors receive high-priority push notifications with hospital details, required blood group, and one-tap response buttons.",
    challenge: "Reliable simultaneous push delivery to thousands of devices filtered by blood group and location within 30-second SLA — solved with Firebase Cloud Functions fan-out pattern and priority FCM channels.",
    features: [
      "GeoFire-powered radius-based donor discovery",
      "Blood group compatibility matrix with Rh factor",
      "Emergency broadcast with <30s delivery SLA",
      "Donation cooldown tracking (56-day cycle)",
      "Hospital verification & request authentication",
    ],
    // metrics: { donors: "1K+", deliveryTime: "<30s", bloodGroups: "8" },
    stack: ["React Native", "Firebase GeoFire", "Cloud Functions", "FCM"],
    links: [
      { label: "Download App", url: "https://play.google.com/store/apps/details?id=com.raktsanjeevani.app", type: "play" },
    ],
    workflow: "blood_network",
    accent: "#f43f5e",
  },
  {
    id: "merani",
    title: "Merani",
    subtitle: "Scheduling Engine",
    category: "Algorithmic",
    description:
      "A Flutter-based on-demand maid/helper scheduling platform managing thousands of recurring time slots with automatic collision detection, intelligent reassignment, and cancellation cascading. The booking algorithm considers provider availability windows, travel time between locations, client preferences and history, and holiday calendars. Both customers and service partners have dedicated apps with real-time sync via GraphQL subscriptions, attendance tracking, and automated invoicing.",
    challenge: "Conflict-free recurring booking algorithm that respects provider availability, travel buffers, client preferences, and handles last-minute cancellation cascading — solved with interval tree data structure and greedy assignment with backtracking.",
    features: [
      "Recurring slot engine with collision detection",
      "Interval tree-based scheduling algorithm",
      "Automated cancellation cascading & reassignment",
      "GraphQL subscriptions for real-time sync",
      "Attendance tracking with geofence check-in",
    ],
    // metrics: { slots: "5K+/mo", conflicts: "0%", reassignment: "<5min" },
    stack: ["Flutter", "GraphQL", "NestJS", "PostgreSQL", "Firebase"],
    links: [
      { label: "User App", url: "https://play.google.com/store/apps/details?id=com.customer.merani", type: "play" },
      { label: "Partner App", url: "https://play.google.com/store/apps/details?id=com.epic.merani", type: "play" },
    ],
    workflow: "booking",
    accent: "#8b5cf6",
  },
  {
    id: "kabat",
    title: "MyKabat",
    subtitle: "Fashion Logistics",
    category: "E-Commerce",
    description:
      "Dubai's premier pre-loved fashion marketplace connecting sellers with buyers across the Middle East. The platform handles high-resolution image processing with automatic compression and CDN distribution via AWS S3, real-time inventory synchronization between web and mobile clients, multi-currency payment processing (AED, USD, EUR) through Stripe Connect with split payouts, and international shipping logistics with tracking integration. Algolia powers sub-100ms search across thousands of listings with faceted filtering.",
    challenge: "Synchronizing media uploads with inventory state across web and mobile clients while maintaining transactional consistency during concurrent purchases — solved with distributed locks and event-sourced inventory ledger.",
    features: [
      "AWS S3 media pipeline with auto-compression",
      "Algolia-powered instant search (<100ms)",
      "Multi-currency processing (AED/USD/EUR)",
      "Stripe Connect split payouts to sellers",
      "International shipping tracking integration",
    ],
    // metrics: { listings: "3K+", searchSpeed: "<100ms", currencies: "3" },
    stack: ["MERN Stack", "AWS S3", "Algolia", "Stripe Connect"],
    links: [{ label: "Visit Website", url: "https://mykabat.com/", type: "web" }],
    workflow: "ecommerce",
    accent: "#10b981",
  },
  {
    id: "bedsdivan",
    title: "BedsDivan",
    subtitle: "Furniture Retail",
    category: "Inventory",
    description:
      "A highly customizable UK-based furniture e-commerce platform with a variant-based product modeling system where every furniture item (beds, divans, mattresses) has dozens of configurable options — size, color, headboard style, storage type, firmness level. The inventory engine tracks stock at the variant level using a Redis-backed real-time deduction system that prevents overselling during concurrent checkouts. PostgreSQL handles complex product relationship queries with materialized views for catalog performance.",
    challenge: "Complex product catalog where each SKU has 50+ permutations dependent on material stock levels — solved with a variant matrix generator and Redis-backed reservation system with TTL-based cart holds.",
    features: [
      "Variant matrix: Size × Color × Storage × Firmness",
      "Redis-backed real-time inventory deduction",
      "Cart reservation with TTL-based holds",
      "Materialized views for catalog performance",
      "Dynamic pricing based on variant combinations",
    ],
    // metrics: { variants: "50+/SKU", concurrency: "100+", cartHold: "15min" },
    stack: ["React.js", "Node.js", "PostgreSQL", "Redis"],
    links: [],
    workflow: "inventory",
    accent: "#6366f1",
  },
  {
    id: "matrimony",
    title: "Matrimonial",
    subtitle: "Matching Engine",
    category: "Social",
    description:
      "A privacy-first matchmaking platform with a sophisticated recommendation engine that scores compatibility across multiple dimensions — education, profession, location, interests, family background, and lifestyle preferences. The system implements granular privacy controls where users choose exactly which profile fields are visible to matches vs. non-matches. Real-time messaging infrastructure built on Socket.io supports read receipts, typing indicators, and media sharing with end-to-end encryption for sensitive conversations.",
    challenge: "Building a match recommendation algorithm that balances user preferences with privacy controls while preventing information leakage — solved with a multi-factor weighted scoring system and field-level access control lists.",
    features: [
      "Multi-factor compatibility scoring algorithm",
      "Field-level privacy access control lists",
      "Real-time messaging with read receipts",
      "Interest-based and preference-weighted matching",
      "Profile verification with admin moderation",
    ],
    // metrics: { matchAccuracy: "94%", profiles: "1K+", dimensions: "12" },
    stack: ["React Native", "Express", "MongoDB", "Socket.io"],
    links: [],
    workflow: "matching",
    accent: "#ec4899",
  },
];

const experience = [
  {
    company: "Epic Global Digital Solution",
    title: "Software Engineer",
    period: "Sep 2024 — Present",
    description:
      "Leading development of scalable mobile and web solutions across multiple domains. Architected and shipped 7+ production applications from scratch.",
    highlights: [
      "Architected & Shipped 'Do It Buddy' ecosystem (User + Partner Apps) to both stores.",
      "Built 'Merani' on-demand maid platform using Flutter & GraphQL with recurring booking algorithms.",
      "Engineered 'CabMe' ride-hailing state machine and 'Raktsanjeevani' geo-fenced alert network.",
      "Built 'MyKabat' cross-border e-commerce with AWS S3 media pipeline.",
      "Managed full CI/CD pipelines, app signing, and Play Store / App Store submissions.",
    ],
  },
  {
    company: "Amar Ujala",
    title: "Web Developer",
    period: "Dec 2024 — Present",
    description:
      "Building high-performance media platforms for one of India's largest media houses.",
    highlights: [
      "Built 'MyJyotish' consultation platform with live audio/video calling features.",
      "Achieved 99+ Core Web Vitals / Lighthouse scores, directly improving SEO rankings.",
      "Implemented complex consultation workflows with payment and scheduling integration.",
    ],
  },
];

// ─── Components ──────────────────────────────────────────────────────────────

function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(14, 165, 233, 0.12)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = useCallback(
    ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
      const { left, top } = currentTarget.getBoundingClientRect();
      mouseX.set(clientX - left);
      mouseY.set(clientY - top);
    },
    [mouseX, mouseY]
  );

  return (
    <div
      className={`spotlight-card group relative border border-slate-800 bg-slate-900/50 overflow-hidden rounded-2xl ${className}`}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 80%)`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

function AnimatedCounter({ value, delay = 0 }: { value: string; delay?: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.3, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, type: "spring", bounce: 0.4 }}
      className="inline-block"
    >
      {value}
    </motion.span>
  );
}

function StoreButton({ label, url, type }: { label: string; url: string; type: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group/btn flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500/50 hover:bg-slate-800 transition-all text-xs font-bold text-slate-300"
    >
      {type === "play" && (
        <SiGoogleplay className="w-4 h-4 text-green-400 group-hover/btn:scale-110 transition-transform" />
      )}
      {type === "web" && (
        <FiGlobe className="w-4 h-4 text-cyan-400 group-hover/btn:scale-110 transition-transform" />
      )}
      <span className="group-hover/btn:text-cyan-300 transition-colors">{label}</span>
    </a>
  );
}

// ─── Workflow Visualizations ─────────────────────────────────────────────────

function MarketplaceSystem() {
  return (
    <div className="relative h-72 w-full rounded-xl overflow-hidden dot-bg">
      {/* Server Core */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10">
        <motion.div
          animate={{ boxShadow: ["0 0 0px rgba(6,182,212,0)", "0 0 30px rgba(6,182,212,0.3)", "0 0 0px rgba(6,182,212,0)"] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="px-6 py-3 bg-slate-900 border border-cyan-800/50 rounded-xl flex flex-col items-center"
        >
          <div className="text-[10px] font-mono text-cyan-400 tracking-wider">SERVER CLUSTER</div>
          <div className="flex gap-1.5 mt-1.5">
            <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse" />
            <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
            <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
          </div>
        </motion.div>
      </div>

      {/* Data Flow Lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 280">
        <motion.line x1="120" y1="220" x2="200" y2="70" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="6 6" animate={{ strokeDashoffset: [12, 0] }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} opacity="0.4" />
        <motion.line x1="280" y1="220" x2="200" y2="70" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="6 6" animate={{ strokeDashoffset: [0, 12] }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} opacity="0.4" />
        {/* Data packets going up */}
        <motion.circle r="3" fill="#0ea5e9" animate={{ cx: [120, 200], cy: [220, 70], opacity: [1, 0] }} transition={{ duration: 1.5, repeat: Infinity }} />
        <motion.circle r="3" fill="#8b5cf6" animate={{ cx: [200, 280], cy: [70, 220], opacity: [0, 1] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }} />
      </svg>

      {/* Apps */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-around px-8 z-10">
        <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity }} className="flex flex-col items-center gap-2">
          <div className="relative h-14 w-14 bg-slate-800 border border-slate-700 rounded-2xl flex items-center justify-center text-2xl shadow-lg">
            <FiSmartphone className="text-cyan-400" />
            <div className="absolute -top-1 -right-1 h-3.5 w-3.5 bg-blue-500 border-2 border-slate-900 rounded-full" />
          </div>
          <span className="text-[10px] font-bold text-slate-400">USER APP</span>
        </motion.div>

        <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} className="self-center">
          <div className="px-3 py-1.5 bg-cyan-950/50 border border-cyan-800/30 rounded-lg text-[9px] font-mono text-cyan-300 animate-pulse">
            MATCHING...
          </div>
        </motion.div>

        <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 1.5 }} className="flex flex-col items-center gap-2">
          <div className="relative h-14 w-14 bg-slate-800 border border-slate-700 rounded-2xl flex items-center justify-center text-2xl shadow-lg">
            <FiUser className="text-cyan-400" />
            <div className="absolute -top-1 -right-1 h-3.5 w-3.5 bg-cyan-500 border-2 border-slate-900 rounded-full" />
          </div>
          <span className="text-[10px] font-bold text-slate-400">PARTNER APP</span>
        </motion.div>
      </div>
    </div>
  );
}

function RideStateMachine() {
  const states = ["SEARCH", "BID", "ACCEPT", "ARRIVE", "TRIP"];
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % states.length), 2000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative h-72 w-full rounded-xl overflow-hidden dot-bg flex flex-col items-center justify-center px-8">
      {/* Track */}
      <div className="w-full max-w-sm h-1.5 bg-slate-800 rounded-full relative mb-16">
        <motion.div
          className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]"
          animate={{ width: `${(active / (states.length - 1)) * 100}%` }}
          transition={{ duration: 0.5 }}
        />
        {/* Nodes */}
        <div className="absolute inset-0 flex justify-between items-center">
          {states.map((s, i) => (
            <div key={s} className="flex flex-col items-center relative">
              <motion.div
                animate={{
                  scale: active === i ? 1.8 : 1,
                  backgroundColor: active >= i ? "#f59e0b" : "#1e293b",
                  borderColor: active >= i ? "#fbbf24" : "#334155",
                }}
                className="h-3 w-3 rounded-full border-2 z-10"
              />
              <span className={`absolute top-6 whitespace-nowrap text-[9px] font-mono ${active === i ? "text-amber-400 font-bold" : "text-slate-600"}`}>
                {s}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Car */}
      <motion.div
        className="absolute text-3xl"
        style={{ top: "35%", color: "#f59e0b" }}
        animate={{ left: `${12 + (active / (states.length - 1)) * 76}%` }}
        transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
      >
        <RiTaxiLine />
      </motion.div>

      <div className="absolute bottom-6 px-4 py-2 bg-slate-900/80 border border-amber-900/30 rounded-lg text-xs font-mono text-amber-400">
        state: <span className="text-amber-300 font-bold">{states[active]}</span>
      </div>
    </div>
  );
}

function GeoBroadcastSystem() {
  return (
    <div className="relative h-72 w-full rounded-xl overflow-hidden dot-bg">
      {/* Center pulse */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div animate={{ scale: [1, 6], opacity: [0.6, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute -inset-4 bg-rose-500/20 rounded-full" />
        <motion.div animate={{ scale: [1, 4], opacity: [0.4, 0] }} transition={{ duration: 2, delay: 0.5, repeat: Infinity }} className="absolute -inset-4 bg-rose-500/20 rounded-full" />
        <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1, repeat: Infinity }} className="relative h-14 w-14 bg-rose-600 rounded-full border-4 border-slate-900 flex items-center justify-center text-2xl shadow-[0_0_30px_rgba(225,29,72,0.5)] z-10 text-white">
          <FiAlertTriangle />
        </motion.div>
      </div>

      {/* Donor nodes */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * 2 * Math.PI - Math.PI / 2;
        return (
          <motion.div
            key={i}
            className="absolute"
            style={{ top: `${50 + 38 * Math.sin(angle)}%`, left: `${50 + 38 * Math.cos(angle)}%` }}
          >
            <motion.div
              initial={{ opacity: 0.2, scale: 0.7 }}
              animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.1, 0.7], borderColor: ["#475569", "#fb7185", "#475569"] }}
              transition={{ duration: 0.6, delay: i * 0.25, repeat: Infinity, repeatDelay: 2.5 }}
              className="h-9 w-9 bg-slate-800 border-2 border-slate-600 rounded-full flex items-center justify-center text-sm shadow-xl text-rose-500"
            >
              <FiHeart />
            </motion.div>
          </motion.div>
        );
      })}

      <div className="absolute top-4 right-4 bg-rose-950/80 border border-rose-800/50 px-3 py-1 rounded-lg text-[10px] text-rose-300 font-mono animate-pulse">
        BROADCASTING #9021
      </div>
    </div>
  );
}

function SchedulingMatrix({ type }: { type: "matrix" | "match" | "inventory" }) {
  if (type === "match") {
    return (
      <div className="relative h-72 w-full rounded-xl overflow-hidden dot-bg flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, ease: "linear", repeat: Infinity }} className="absolute w-48 h-48 border border-dashed border-pink-800/30 rounded-full" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 30, ease: "linear", repeat: Infinity }} className="absolute w-64 h-64 border border-dashed border-slate-800 rounded-full" />
        <div className="relative z-10 flex gap-6 items-center">
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="h-16 w-16 bg-slate-800 border-2 border-slate-700 rounded-full flex items-center justify-center text-2xl shadow-xl text-pink-400">
            <FiUser />
          </motion.div>
          <div className="w-20 h-1 bg-slate-800 rounded-full overflow-hidden">
            <motion.div animate={{ width: ["0%", "100%", "0%"] }} transition={{ duration: 2, repeat: Infinity }} className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full" />
          </div>
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2, delay: 1, repeat: Infinity }} className="h-16 w-16 bg-slate-800 border-2 border-slate-700 rounded-full flex items-center justify-center text-2xl shadow-xl text-rose-400">
            <FiUser />
          </motion.div>
        </div>
        <div className="absolute bottom-6 px-4 py-1.5 bg-slate-900/80 border border-pink-800/30 rounded-lg text-xs font-mono text-pink-400">MATCH_SCORE: 98.4%</div>
      </div>
    );
  }

  if (type === "inventory") {
    return (
      <div className="relative h-72 w-full rounded-xl overflow-hidden dot-bg flex flex-col items-center justify-center gap-6">
        <div className="flex gap-6">
          {[{ icon: <FiHome />, n: 12 }, { icon: <FiPackage />, n: 17 }, { icon: <FiShoppingBag />, n: 22 }].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }} className="h-14 w-14 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center text-2xl shadow-lg relative text-indigo-400">
                {item.icon}
                <div className="absolute -top-2 -right-2 bg-indigo-600 text-white text-[8px] px-1.5 py-0.5 rounded-full font-bold shadow-md">x{item.n}</div>
              </motion.div>
              <motion.div animate={{ width: ["100%", "30%", "100%"] }} transition={{ duration: 4, delay: i * 0.6, repeat: Infinity }} className="h-1 w-12 bg-indigo-500/40 rounded-full" />
            </div>
          ))}
        </div>
        <div className="text-[9px] font-mono text-indigo-300 bg-indigo-950/40 px-4 py-1.5 rounded-lg border border-indigo-900/30">SYNCING [Size, Color, Material]</div>
      </div>
    );
  }

  // Booking matrix
  return (
    <div className="relative h-72 w-full rounded-xl overflow-hidden p-6 grid grid-cols-7 gap-1.5 content-center">
      {Array.from({ length: 28 }).map((_, i) => {
        const isBooked = i % 4 === 0 || i % 7 === 2;
        return (
          <motion.div
            key={i}
            className="aspect-square rounded-lg bg-slate-900 border border-slate-800 relative"
            animate={{
              backgroundColor: isBooked ? "rgba(139,92,246,0.25)" : "rgba(15,23,42,1)",
              borderColor: isBooked ? "rgba(139,92,246,0.4)" : "rgba(30,41,59,1)",
            }}
            transition={{ duration: 2, delay: i * 0.04, repeat: Infinity, repeatType: "reverse" }}
          >
            {isBooked && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: [0, 1.2, 1] }} transition={{ duration: 0.4, delay: i * 0.04 }} className="absolute inset-0 flex items-center justify-center text-base text-violet-500">
                <FiCheck />
              </motion.div>
            )}
          </motion.div>
        );
      })}
      <div className="absolute bottom-4 inset-x-0 text-center font-mono text-[10px] text-violet-400 animate-pulse">OPTIMIZING SLOTS...</div>
    </div>
  );
}

function EcommerceFlow() {
  return (
    <div className="relative h-72 w-full rounded-xl overflow-hidden dot-bg flex items-center justify-center gap-8 px-6">
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }} className="flex flex-col items-center gap-2">
        <div className="text-4xl text-slate-400"><FiTruck /></div>
        <span className="text-[10px] font-bold text-slate-500">SELLER</span>
      </motion.div>

      <div className="relative w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <motion.div animate={{ x: [-96, 96] }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
      </div>

      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, delay: 0.5, repeat: Infinity }} className="flex flex-col items-center gap-2 relative">
        <div className="text-4xl text-emerald-500"><FiCloud /></div>
        <span className="text-[10px] font-bold text-emerald-400">AWS S3</span>
        <motion.div animate={{ y: [15, -15], opacity: [1, 0] }} transition={{ duration: 1, repeat: Infinity }} className="absolute -right-5 top-0 text-lg text-emerald-400/40"><FiPackage /></motion.div>
        <motion.div animate={{ y: [15, -15], opacity: [1, 0] }} transition={{ duration: 1.2, delay: 0.5, repeat: Infinity }} className="absolute -left-5 top-2 text-lg text-emerald-400/40"><FiPackage /></motion.div>
      </motion.div>

      <div className="relative w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <motion.div animate={{ x: [-96, 96] }} transition={{ duration: 1.5, delay: 0.3, repeat: Infinity, ease: "linear" }} className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
      </div>

      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, delay: 1, repeat: Infinity }} className="flex flex-col items-center gap-2">
        <div className="text-4xl text-emerald-500"><FiShoppingCart /></div>
        <span className="text-[10px] font-bold text-slate-500">BUYER</span>
      </motion.div>
    </div>
  );
}

// ─── Scroll-Driven Section Wrapper ───────────────────────────────────────────

function ScrollReveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "left" | "right" | "scale";
  delay?: number;
}) {
  const variants = {
    up: { hidden: { opacity: 0, y: 80 }, visible: { opacity: 1, y: 0 } },
    left: { hidden: { opacity: 0, x: -60 }, visible: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: 60 }, visible: { opacity: 1, x: 0 } },
    scale: { hidden: { opacity: 0, scale: 0.85, filter: "blur(10px)" }, visible: { opacity: 1, scale: 1, filter: "blur(0px)" } },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      variants={variants[direction]}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-16">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="h-px max-w-md bg-gradient-to-r from-transparent via-slate-700 to-transparent"
      />
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  // Hero parallax
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroScroll, [0, 1], [0, 150]);
  const heroOpacity = useTransform(heroScroll, [0, 0.6], [1, 0]);
  const heroScale = useTransform(heroScroll, [0, 0.6], [1, 0.92]);


  // Container animations for staggered children
  const staggerContainer = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };
  const staggerItem = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <main ref={containerRef} className="relative min-h-screen bg-[#020617] text-slate-200 selection:bg-cyan-500/30 overflow-x-hidden">
      <div className="noise" />

      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 origin-left z-[60]" style={{ scaleX }} />

      {/* Background Orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-15%] right-[-5%] h-[700px] w-[700px] rounded-full bg-violet-600/8 blur-[150px]" />
        <div className="absolute bottom-[-15%] left-[-5%] h-[600px] w-[600px] rounded-full bg-cyan-600/8 blur-[150px]" />
        <div className="absolute top-[40%] left-[50%] h-[400px] w-[400px] rounded-full bg-blue-600/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ═══════════════════ HERO (Parallax) ═══════════════════ */}
        <section ref={heroRef} className="min-h-screen flex flex-col items-center justify-center text-center relative pb-20">
          {/* Orbiting Elements */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-0 h-0">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 25, ease: "linear", repeat: Infinity }} className="absolute" style={{ width: 0, height: 0 }}>
                <div className="absolute" style={{ transform: "translateX(160px)" }}>
                  <div className="h-2 w-2 rounded-full bg-cyan-500/40 blur-[1px]" />
                </div>
              </motion.div>
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 35, ease: "linear", repeat: Infinity }} className="absolute" style={{ width: 0, height: 0 }}>
                <div className="absolute" style={{ transform: "translateX(220px)" }}>
                  <div className="h-1.5 w-1.5 rounded-full bg-violet-500/30 blur-[1px]" />
                </div>
              </motion.div>
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 18, ease: "linear", repeat: Infinity }} className="absolute" style={{ width: 0, height: 0 }}>
                <div className="absolute" style={{ transform: "translateX(110px) translateY(70px)" }}>
                  <div className="h-1 w-1 rounded-full bg-fuchsia-500/30 blur-[1px]" />
                </div>
              </motion.div>
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 45, ease: "linear", repeat: Infinity }} className="absolute" style={{ width: 0, height: 0 }}>
                <div className="absolute" style={{ transform: "translateX(280px) translateY(-30px)" }}>
                  <div className="h-1 w-1 rounded-full bg-amber-500/20 blur-[1px]" />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Parallax Content */}
          <motion.div
            style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
            className="flex flex-col items-center"
          >
            {/* Name Reveal */}
            <motion.div
              initial={{ scale: 0.3, opacity: 0, filter: "blur(20px)" }}
              animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 relative"
            >
              <div className="absolute -inset-20 bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-violet-500/15 blur-3xl rounded-full animate-pulse-glow" />
              <h1 className="relative text-8xl sm:text-[6rem] font-black tracking-tighter leading-[0.85] text-shimmer">
                PRABHAT
                <br />
                SINGH
              </h1>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-slate-700 backdrop-blur text-sm font-medium text-slate-300">
                <span className="relative flex h-2 w-2"><span className="animate-ping absolute h-full w-full rounded-full bg-green-400 opacity-75" /><span className="relative h-2 w-2 rounded-full bg-green-500" /></span>
                Full-Stack Product Engineer
              </span>
            </motion.div>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="text-xl sm:text-2xl text-slate-400 font-light max-w-2xl leading-relaxed mb-14">
              I build <strong className="text-cyan-300 font-medium">production-grade ecosystems</strong> that handle{" "}
              <strong className="text-violet-300 font-medium">real transactions</strong>,{" "}
              <strong className="text-pink-300 font-medium">real users</strong>, and{" "}
              <strong className="text-amber-300 font-medium">real scale</strong>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} className="flex gap-4 mb-20">
              <a href="mailto:prabhat8701.ps@gmail.com" className="group px-8 py-4 rounded-full bg-white text-slate-950 font-bold hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all relative overflow-hidden">
                <span className="relative z-10">Let&apos;s Build</span>
              </a>
              <a href="https://github.com/prabhat8701" target="_blank" className="px-8 py-4 rounded-full bg-slate-900 border border-slate-700 text-white font-medium hover:bg-slate-800 hover:border-slate-600 transition-all">
                View Code
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl"
            >
              {stats.map((s, i) => (
                <motion.div key={i} variants={staggerItem} className="group p-4 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 hover:bg-slate-900/80 transition-all text-center">
                  <div className="text-3xl text-cyan-500/80 mb-2 group-hover:scale-110 group-hover:text-cyan-400 transition-all inline-block">{s.icon}</div>
                  <div className="text-3xl font-black text-white mb-1">
                    <AnimatedCounter value={s.value} delay={1.8 + i * 0.15} />
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wider">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }} className="absolute bottom-8">
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} className="flex flex-col items-center gap-2 text-slate-600 text-xs">
              <span className="uppercase tracking-[0.3em]">Scroll</span>
              <div className="w-5 h-8 rounded-full border-2 border-slate-700 flex justify-center pt-1.5">
                <motion.div animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }} transition={{ duration: 1.8, repeat: Infinity }} className="w-1 h-1 bg-slate-500 rounded-full" />
              </div>
            </motion.div>
          </motion.div>
        </section>

        <SectionDivider />

        {/* ═══════════════════ ABOUT ME ═══════════════════ */}
        <section className="mb-20">
          {/* Section Header */}
          <ScrollReveal direction="left" className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="h-px bg-cyan-500/50 block"
              />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">About Me</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-bold text-white leading-tight mb-6">
              I build systems, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">not just screens.</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed max-w-3xl">
              I am a full-stack product engineer with hands-on experience building{" "}
              <strong className="text-white">production-ready, scalable, multi-role transactional systems</strong>{" "}
              across <em className="text-cyan-300">health-tech, mobility, service marketplaces, e-commerce, furniture retail, and social platforms</em>.
              Every project follows disciplined engineering: defined state machines, RBAC, scalable backends, and real deployment.{" "}
              <span className="text-white font-medium">I don&apos;t prototype — I ship.</span>
            </p>
          </ScrollReveal>

          {/* ─── My Process / Workflow ─── */}
          <div className="mb-24">
            <ScrollReveal direction="right">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500 mb-10 flex items-center gap-3">
                <span className="h-px w-6 bg-slate-700" />
                How I Work
              </h3>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
              {/* Connecting Line (desktop) */}
              <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-slate-800 z-0">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-cyan-500/50 via-violet-500/50 to-fuchsia-500/50 origin-left"
                />
              </div>

              {workflowSteps.map((step, i) => (
                <ScrollReveal key={step.phase} direction="up" delay={i * 0.15} className="relative z-10">
                  <div className="text-center mb-4">
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-slate-900 border border-slate-800 text-3xl shadow-xl mb-3 cursor-default text-cyan-400"
                    >
                      {step.icon}
                    </motion.div>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] font-mono text-slate-600 mb-1 block">{step.phase}</span>
                    <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* ─── Skill Categories Grid ─── */}
          <div className="mb-24">
            <ScrollReveal direction="left">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500 mb-10 flex items-center gap-3">
                <span className="h-px w-6 bg-slate-700" />
                Core Competencies
              </h3>
            </ScrollReveal>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {skillCategories.map((cat) => (
                <motion.div key={cat.title} variants={staggerItem}>
                  <SpotlightCard spotlightColor={`${cat.color}20`} className="p-6 h-full">
                    <div className="flex items-center gap-3 mb-6">
                      <div
                        className="h-10 w-10 rounded-xl flex items-center justify-center text-xl"
                        style={{ backgroundColor: `${cat.color}15`, border: `1px solid ${cat.color}30` }}
                      >
                        {cat.icon}
                      </div>
                      <h4 className="text-base font-bold text-white">{cat.title}</h4>
                    </div>

                    <div className="space-y-4">
                      {cat.skills.map((skill, skillIdx) => (
                        <div key={skill.name}>
                          <div className="flex justify-between text-sm mb-1.5">
                            <span className="text-slate-300 font-medium">{skill.name}</span>
                            <span className="text-slate-600 font-mono text-xs">{skill.level}%</span>
                          </div>
                          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.2, delay: skillIdx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                              className="h-full rounded-full"
                              style={{
                                background: `linear-gradient(90deg, ${cat.color}, ${cat.color}88)`,
                                boxShadow: `0 0 8px ${cat.color}40`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ─── Toolbox ─── */}
          <div className="mb-24">
            <ScrollReveal direction="right">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500 mb-10 flex items-center gap-3">
                <span className="h-px w-6 bg-slate-700" />
                My Toolbox
              </h3>
            </ScrollReveal>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-4 sm:grid-cols-8 gap-3"
            >
              {toolbox.map((tool) => (
                <motion.div
                  key={tool.name}
                  variants={{
                    hidden: { opacity: 0, scale: 0.3, y: 20 },
                    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", bounce: 0.5 } },
                  }}
                  whileHover={{ y: -8, scale: 1.12 }}
                  className="group/tool flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-slate-600 transition-colors cursor-default"
                >
                  <span className="text-2xl group-hover/tool:scale-110 transition-transform">{tool.icon}</span>
                  <span className="text-[9px] text-slate-500 font-medium group-hover/tool:text-slate-300 transition-colors text-center leading-tight">{tool.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ─── Experience Timeline ─── */}
          <div>
            <ScrollReveal direction="left">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500 mb-10 flex items-center gap-3">
                <span className="h-px w-6 bg-slate-700" />
                Professional Journey
              </h3>
            </ScrollReveal>

            <div className="relative">
              {/* Vertical Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-800 hidden md:block">
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="w-full h-full bg-gradient-to-b from-cyan-500/50 to-violet-500/50 origin-top"
                />
              </div>

              <div className="space-y-8">
                {experience.map((job, idx) => (
                  <ScrollReveal key={idx} direction="right" delay={idx * 0.2} className="relative md:pl-16">
                    {/* Timeline Dot */}
                    <div className="hidden md:block absolute left-0 top-8 z-10">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.2 + 0.3, type: "spring", bounce: 0.5 }}
                        className="h-3 w-3 rounded-full bg-cyan-500 border-4 border-[#020617] shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                        style={{ marginLeft: "-.25rem" }}
                      />
                    </div>

                    <SpotlightCard className="p-8">
                      <div className="flex justify-between items-start mb-5 flex-wrap gap-3">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="text-xl font-bold text-white">{job.title}</h3>
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute h-full w-full rounded-full bg-green-400 opacity-75" />
                              <span className="relative h-2 w-2 rounded-full bg-green-500" />
                            </span>
                          </div>
                          <div className="text-sm text-cyan-400 font-medium">{job.company}</div>
                        </div>
                        <div className="text-[11px] font-mono text-slate-500 px-3 py-1.5 bg-slate-800 rounded-full border border-slate-700 whitespace-nowrap animate-border-dance">
                          {job.period}
                        </div>
                      </div>

                      <p className="text-sm text-slate-400 mb-6 leading-relaxed border-b border-slate-800 pb-5">
                        {job.description}
                      </p>

                      <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="space-y-3"
                      >
                        {job.highlights.map((h, i) => (
                          <motion.div key={i} variants={staggerItem} className="flex gap-3 items-start group/h">
                            <div className="mt-2 flex-shrink-0">
                              <div className="h-1.5 w-1.5 rounded-full bg-cyan-500/50 group-hover/h:bg-cyan-400 group-hover/h:shadow-[0_0_6px_rgba(6,182,212,0.8)] transition-all" />
                            </div>
                            <span className="text-sm text-slate-400 group-hover/h:text-slate-200 transition-colors leading-relaxed">{h}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                    </SpotlightCard>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ═══════════════════ MARQUEE ═══════════════════ */}
        <section className="mb-20 -mx-4 sm:-mx-6 lg:-mx-8 overflow-hidden py-8 border-y border-slate-800/50 relative">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#020617] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#020617] to-transparent z-10 pointer-events-none" />
          <div className="flex whitespace-nowrap">
            <div className="marquee-track">
              {["REACT NATIVE", "FLUTTER", "NODE.JS", "NEXT.JS", "GRAPHQL", "SOCKET.IO", "FIREBASE", "STRIPE", "POSTGRESQL", "MONGODB", "DOCKER", "AWS", "REDIS", "ALGOLIA"].map((t) => (
                <span key={t} className="text-sm font-bold text-slate-600 tracking-widest">
                  {t} <span className="text-cyan-800 mx-2">◆</span>
                </span>
              ))}
            </div>
            <div className="marquee-track" aria-hidden>
              {["REACT NATIVE", "FLUTTER", "NODE.JS", "NEXT.JS", "GRAPHQL", "SOCKET.IO", "FIREBASE", "STRIPE", "POSTGRESQL", "MONGODB", "DOCKER", "AWS", "REDIS", "ALGOLIA"].map((t) => (
                <span key={t} className="text-sm font-bold text-slate-600 tracking-widest">
                  {t} <span className="text-cyan-800 mx-2">◆</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ═══════════════════ PROJECTS ═══════════════════ */}
        <section className="mb-20">
          <ScrollReveal direction="left" className="mb-16">
            <div className="flex items-center gap-3">
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="h-px bg-cyan-500/50 block"
              />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">Shipped Systems</span>
            </div>
          </ScrollReveal>

          <div className="space-y-32">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group relative"
              >
                {/* Project Header */}
                <ScrollReveal direction={index % 2 === 0 ? "left" : "right"}>
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <span className="text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border inline-block mb-3" style={{ color: project.accent, borderColor: `${project.accent}30`, backgroundColor: `${project.accent}10` }}>
                        {project.category}
                      </span>
                      <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">{project.title}</h2>
                      <span className="text-base text-slate-400 font-light">{project.subtitle}</span>
                    </div>
                    {/* Metrics inline */}
                    {/* <div className="flex gap-2">
                      {Object.entries(project.metrics as unknown as Record<string, string>).map(([key, val]) => (
                        <div key={key} className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-center">
                          <div className="text-sm font-bold text-white leading-tight">{val}</div>
                          <div className="text-[8px] text-slate-500 uppercase tracking-wider">{key.replace(/([A-Z])/g, " $1").trim()}</div>
                        </div>
                      ))}
                    </div> */}
                  </div>
                </ScrollReveal>

                {/* Description */}
                <ScrollReveal direction="up" delay={0.1}>
                  <p className="text-slate-300 leading-relaxed mb-8 max-w-4xl text-[15px]">{project.description}</p>
                </ScrollReveal>

                {/* Two Column: Features + Viz */}
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8 ${index % 2 === 1 ? "direction-rtl" : ""}`}>
                  {/* Left: Features + Challenge */}
                  <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-2" : ""}`} style={{ direction: "ltr" }}>
                    {/* Challenge */}
                    <ScrollReveal direction={index % 2 === 0 ? "left" : "right"} delay={0.15}>
                      <div className="bg-slate-900/60 border-l-3 pl-4 py-3 rounded-r-lg" style={{ borderLeftWidth: "3px", borderColor: `${project.accent}50` }}>
                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block mb-1">Engineering Challenge</span>
                        <p className="text-sm text-slate-400 leading-relaxed">{project.challenge}</p>
                      </div>
                    </ScrollReveal>

                    {/* Features */}
                    <ScrollReveal direction={index % 2 === 0 ? "left" : "right"} delay={0.2}>
                      <div className="space-y-2.5">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Key Features</span>
                        {project.features.map((feat: string, fi: number) => (
                          <div key={fi} className="flex items-start gap-2.5 group/feat">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0 group-hover/feat:scale-150 transition-transform" style={{ backgroundColor: project.accent }} />
                            <span className="text-[13px] text-slate-400 group-hover/feat:text-slate-200 transition-colors leading-snug">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </ScrollReveal>

                    {/* Stack + Links */}
                    <ScrollReveal direction={index % 2 === 0 ? "left" : "right"} delay={0.25}>
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span key={tech} className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-slate-950 text-slate-500 border border-slate-800">{tech}</span>
                        ))}
                      </div>
                      {project.links.length > 0 && (
                        <div className="flex gap-3 mt-4">
                          {project.links.map((link) => (
                            <StoreButton key={link.url} label={link.label} url={link.url} type={link.type} />
                          ))}
                        </div>
                      )}
                    </ScrollReveal>
                  </div>

                  {/* Right: Visualization */}
                  <div className={index % 2 === 1 ? "lg:order-1" : ""} style={{ direction: "ltr" }}>
                    <ScrollReveal direction="scale" delay={0.15}>
                      <SpotlightCard className="bg-slate-950 border-slate-800 p-1.5 shadow-2xl transform transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]">
                        <div className="bg-[#080f1f] rounded-xl overflow-hidden border border-slate-800/50">
                          <div className="h-7 bg-[#0c1425] flex items-center px-3 gap-1.5 border-b border-slate-800/50">
                            <div className="h-2 w-2 rounded-full bg-red-500/30" />
                            <div className="h-2 w-2 rounded-full bg-amber-500/30" />
                            <div className="h-2 w-2 rounded-full bg-green-500/30" />
                            <span className="ml-3 text-[9px] text-slate-600 font-mono">{project.id}.arch</span>
                          </div>
                          <div className="p-3 min-h-[280px] flex items-center justify-center relative">
                            <div className="absolute inset-0 opacity-5 pointer-events-none grid-bg" />
                            {project.workflow === "marketplace" && <MarketplaceSystem />}
                            {project.workflow === "ride_tracking" && <RideStateMachine />}
                            {project.workflow === "blood_network" && <GeoBroadcastSystem />}
                            {project.workflow === "booking" && <SchedulingMatrix type="matrix" />}
                            {project.workflow === "ecommerce" && <EcommerceFlow />}
                            {project.workflow === "inventory" && <SchedulingMatrix type="inventory" />}
                            {project.workflow === "matching" && <SchedulingMatrix type="match" />}
                          </div>
                        </div>
                      </SpotlightCard>
                    </ScrollReveal>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <SectionDivider />

        {/* ═══════════════════ FOOTER ═══════════════════ */}
        <footer className="pt-20 pb-16">
          <ScrollReveal direction="scale" className="text-center max-w-xl mx-auto mb-12">
            <h4 className="text-4xl font-bold text-white mb-4">Ready to ship?</h4>
            <p className="text-slate-400 mb-8">I&apos;m always open to discussing new projects and engineering challenges.</p>
            <a href="mailto:prabhat8701.ps@gmail.com" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-slate-950 font-bold hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-shadow">
              prabhat8701.ps@gmail.com
            </a>
          </ScrollReveal>
          <div className="text-center text-slate-700 text-[10px] uppercase tracking-[0.3em]">
            Designed &amp; Engineered by Prabhat Singh
          </div>
        </footer>
      </div>
    </main>
  );
}

