import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Droplets,
  Layers,
  Armchair,
  Shield,
  CheckCircle2,
  AlertCircle,
  ZoomIn,
  Navigation,
  MessageSquare,
} from "lucide-react";

// --- Brand SVG Icons ---
const FacebookIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

// --- Types ---
interface ServiceItem {
  number: string;
  title: string;
  description: string;
  image: string;
  icon: React.ElementType;
}

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

// --- Data (Strictly matching AutoBros services & info) ---
const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Exterior Car Wash",
    description:
      "Professional exterior washing to remove dirt and refresh your vehicle's appearance.",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
    icon: Droplets,
  },
  {
    number: "02",
    title: "Waxing",
    description:
      "Enhance your vehicle's shine and add an additional layer of surface care.",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Paint Polishing",
    description:
      "Improve paint appearance and restore a smoother, more refined finish.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
    icon: Layers,
  },
  {
    number: "04",
    title: "Interior Cleaning",
    description:
      "Refresh the cabin with careful cleaning of interior surfaces.",
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=900&q=80",
    icon: Shield,
  },
  {
    number: "05",
    title: "Upholstery Cleaning",
    description:
      "Clean and care for vehicle upholstery to improve the overall interior experience.",
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=80",
    icon: Armchair,
  },
];

const GALLERY_CATEGORIES = [
  "All",
  "Exterior Detailing",
  "Car Washing",
  "Waxing & Polishing",
  "Interior Cleaning",
  "Upholstery Care",
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Studio Gloss Finish (Representative Stock Photo)",
    category: "Exterior Detailing",
    image:
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    title: "Exterior Wash & Shine (Representative Stock Photo)",
    category: "Car Washing",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    title: "Refined Paint & Polish (Representative Stock Photo)",
    category: "Waxing & Polishing",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    title: "Cabin Surface Refresh (Representative Stock Photo)",
    category: "Interior Cleaning",
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 5,
    title: "Seating & Upholstery Care (Representative Stock Photo)",
    category: "Upholstery Care",
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 6,
    title: "Showroom Reflections (Representative Stock Photo)",
    category: "Exterior Detailing",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80",
  },
];

const FAQS: FaqItem[] = [
  {
    question: "Where is AutoBros located?",
    answer:
      "AutoBros Car Detailing is located at 147 Lawton Rd, Riverside, IL 60546, USA, serving Riverside, Chicago, and surrounding Chicagoland communities.",
  },
  {
    question: "What are your business hours?",
    answer:
      "Reported hours are 8:00 AM – 8:00 PM. Please contact us directly at 1 (708) 287-7379 or Autobroscardetailing@gmail.com to confirm current availability.",
  },
  {
    question: "What detailing services do you offer?",
    answer:
      "We offer Exterior Car Wash, Waxing, Paint Polishing, Interior Cleaning, and Upholstery Cleaning.",
  },
  {
    question: "Do you offer interior cleaning?",
    answer:
      "Yes, we provide Interior Cleaning to refresh the cabin with careful cleaning of interior surfaces.",
  },
  {
    question: "Do you provide upholstery cleaning?",
    answer:
      "Yes, we offer Upholstery Cleaning to clean and care for vehicle upholstery and improve the overall interior experience.",
  },
  {
    question: "Do you offer waxing and polishing?",
    answer:
      "Yes, we offer Waxing to enhance shine and add surface care, as well as Paint Polishing to improve paint appearance and restore a smoother, more refined finish.",
  },
  {
    question: "How can I book an appointment?",
    answer:
      "Use the booking form on this page or contact AutoBros directly by phone at 1 (708) 287-7379, email at Autobroscardetailing@gmail.com, or Facebook.",
  },
  {
    question: "How can I contact AutoBros?",
    answer:
      "You can call 1 (708) 287-7379, email Autobroscardetailing@gmail.com, message us on Facebook (facebook.com/myautobros), or visit 147 Lawton Rd, Riverside, IL 60546.",
  },
  {
    question: "Do I need an appointment before visiting?",
    answer:
      "Please contact AutoBros directly before visiting to confirm scheduling, service availability, and any current drop-off or appointment details.",
  },
];

const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=147+Lawton+Rd,+Riverside,+IL+60546,+USA";

const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=147+Lawton+Rd,+Riverside,+IL+60546,+USA&output=embed";

export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [formValues, setFormValues] = useState({
    fullName: "",
    phone: "",
    email: "",
    vehicleMake: "",
    vehicleModel: "",
    vehicleType: "Sedan",
    service: "Exterior Car Wash",
    date: "",
    details: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const selectServiceAndScroll = (serviceTitle: string) => {
    setFormValues((prev) => ({ ...prev, service: serviceTitle }));
    setSubmitted(false);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!formValues.fullName.trim()) errors.fullName = "Full name is required.";
    if (!formValues.phone.trim()) errors.phone = "Phone number is required.";
    if (!formValues.email.trim() || !formValues.email.includes("@")) {
      errors.email = "A valid email address is required.";
    }
    if (!formValues.vehicleMake.trim())
      errors.vehicleMake = "Vehicle make is required.";
    if (!formValues.vehicleModel.trim())
      errors.vehicleModel = "Vehicle model is required.";

    setFormErrors(errors);
    if (Object.keys(errors).length === 0) {
      setSubmitted(true);
    }
  };

  const filteredGallery =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === activeCategory);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "About", href: "#about" },
    { label: "Location", href: "#location" },
    { label: "Contact", href: "#booking" },
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-white selection:bg-[#E32636] selection:text-white overflow-x-clip">
      {/* 1. Sticky Navigation Bar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#080808] border-[#292929] py-3.5 shadow-2xl"
            : "bg-[#080808]/65 backdrop-blur-md border-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded bg-[#E32636] flex items-center justify-center font-heading font-bold text-white tracking-tighter shadow-lg shadow-[#E32636]/30 group-hover:scale-105 transition-transform">
              AB
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-heading font-bold tracking-[0.18em] text-sm sm:text-base uppercase text-white">
                AUTO <span className="text-[#C4C4C4]">BROS</span>
              </span>
              <span className="text-[9px] tracking-[0.24em] text-[#A0A0A0] uppercase mt-0.5">
                Car Detailing
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs uppercase tracking-[0.15em] text-[#C4C4C4] hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#E32636] hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a
              href="#booking"
              className="bg-[#E32636] hover:bg-[#C71D2C] text-white text-xs font-semibold uppercase tracking-[0.14em] px-5 py-2.5 rounded transition-all shadow-lg shadow-[#E32636]/25"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2.5">
            <a
              href="#booking"
              className="bg-[#E32636] text-white text-[11px] font-semibold uppercase tracking-wider px-3.5 py-2 rounded"
            >
              Book Now
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-white hover:text-[#E32636] transition-colors"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#111111] border-b border-[#292929] overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-3">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm uppercase tracking-[0.14em] text-[#C4C4C4] hover:text-white py-2 border-b border-[#292929]/70"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#booking"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 bg-[#E32636] text-center text-white text-xs font-semibold uppercase tracking-[0.14em] py-3.5 rounded"
                >
                  Book Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/80 to-[#080808]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/50" />
        <div className="absolute -right-24 top-1/3 w-96 h-96 bg-[#E32636]/20 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-[#181818]/90 border border-[#292929] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#E32636]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C4C4C4]">
                Riverside, IL • Chicagoland
              </span>
            </div>

            <h1 className="font-heading font-bold uppercase text-4xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-white mb-6">
              More Than A Wash.
              <br />
              It's An <span className="text-[#E32636]">Auto Bros</span>
              <br />
              <span className="text-[#C4C4C4]">Transformation.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#A0A0A0] max-w-xl leading-relaxed mb-9">
              Professional car detailing that brings back the shine, restores
              the feel, and makes every drive worth looking forward to.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-2 bg-[#E32636] hover:bg-[#C71D2C] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded transition-all shadow-lg shadow-[#E32636]/30"
              >
                Book Your Detail
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 bg-[#181818]/90 hover:bg-[#222222] border border-[#292929] text-[#C4C4C4] hover:text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded transition-all"
              >
                Explore Services
              </a>
            </div>

            <p className="text-xs text-[#A0A0A0] tracking-wide">
              Professional Automotive Detailing | Riverside, Illinois
            </p>
          </motion.div>
        </div>

        <motion.a
          href="#intro"
          aria-label="Scroll down"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#A0A0A0] hover:text-white"
        >
          <span className="text-[10px] uppercase tracking-[0.22em]">Scroll</span>
          <ChevronDown className="w-4 h-4 text-[#E32636]" />
        </motion.a>
      </section>

      {/* 3. Introduction / Brand Statement */}
      <section
        id="intro"
        className="py-24 bg-[#111111] border-y border-[#292929]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden border border-[#292929]"
          >
            <img
              src="https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80"
              alt="AutoBros automotive detailing studio care"
              loading="lazy"
              className="w-full h-[420px] sm:h-[460px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E32636]">
              Studio Philosophy
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-white mt-3 leading-tight">
              Your Car Deserves Better.
            </h2>
            <p className="text-[#C4C4C4] mt-5 text-base leading-relaxed">
              At AutoBros, we believe every vehicle deserves attention to detail.
              From a refreshing exterior wash to interior cleaning and
              professional polishing, we're here to help your vehicle look its
              best.
            </p>
            <div className="mt-8 pt-6 border-t border-[#292929] flex flex-wrap items-center gap-6 text-xs text-[#A0A0A0]">
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#E32636]" />
                147 Lawton Rd, Riverside, IL 60546
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#E32636]" />
                Reported Hours: 8:00 AM – 8:00 PM
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Services Section */}
      <section id="services" className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E32636]">
              Detailing Menu
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-white mt-3 leading-tight">
              The Auto Bros Detailing Experience.
            </h2>
            <p className="text-[#A0A0A0] mt-4 text-base">
              Complete care for your vehicle, inside and out.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="group bg-[#181818] border border-[#292929] rounded-xl overflow-hidden flex flex-col hover:border-[#E32636]/70 transition-all duration-300"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/25 to-transparent" />
                  <span className="absolute top-4 left-4 font-heading font-bold text-xs tracking-[0.2em] bg-[#080808]/90 text-[#C4C4C4] border border-[#292929] px-3 py-1.5 rounded">
                    {service.number}
                  </span>
                  <div className="absolute top-4 right-4 w-9 h-9 rounded bg-[#080808]/85 border border-[#292929] flex items-center justify-center">
                    <service.icon className="w-4 h-4 text-[#E32636]" />
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-heading font-bold uppercase text-lg text-white group-hover:text-[#E32636] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#A0A0A0] mt-2.5 leading-relaxed flex-1">
                    {service.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#292929] flex items-center justify-between gap-3">
                    <a
                      href="#booking"
                      onClick={() => selectServiceAndScroll(service.title)}
                      className="text-xs uppercase tracking-wider text-[#C4C4C4] hover:text-white transition-colors"
                    >
                      Learn More
                    </a>
                    <button
                      onClick={() => selectServiceAndScroll(service.title)}
                      className="bg-[#E32636] hover:bg-[#C71D2C] text-white text-[11px] font-semibold uppercase tracking-wider px-4 py-2 rounded transition-colors"
                    >
                      Book This Service
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Premium Detailing Showcase */}
      <section className="relative py-28 overflow-hidden border-y border-[#292929]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#080808]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/70 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E32636]">
              Precision Craftsmanship
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-white mt-3 leading-tight">
              The Difference Is In The Details.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-8">
              {[
                "Exterior appearance",
                "Paint shine",
                "Interior freshness",
                "Professional vehicle care",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3 bg-[#181818]/90 border border-[#292929] px-4 py-3 rounded"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#E32636] shrink-0" />
                  <span className="text-sm text-[#C4C4C4] font-medium">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 bg-[#E32636] hover:bg-[#C71D2C] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded transition-all shadow-lg shadow-[#E32636]/30"
              >
                Get Your Car Detailed
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Gallery Section */}
      <section id="gallery" className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E32636]">
                Visual Showcase
              </span>
              <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-white mt-2">
                The Auto Bros Finish.
              </h2>
              <p className="text-xs text-[#A0A0A0] mt-2">
                * Representative stock automotive photography shown prior to
                uploading completed studio photos.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-medium px-4 py-2 rounded border transition-all ${
                    activeCategory === cat
                      ? "bg-[#E32636] border-[#E32636] text-white"
                      : "bg-[#181818] border-[#292929] text-[#A0A0A0] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                onClick={() => setLightbox(item)}
                className="group relative h-72 rounded-xl overflow-hidden bg-[#181818] border border-[#292929] cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent" />
                <div className="absolute top-4 right-4 w-9 h-9 rounded bg-[#080808]/80 border border-[#292929] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4 text-[#E32636]" />
                </div>
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E32636]">
                    {item.category}
                  </span>
                  <h3 className="font-heading font-semibold text-white text-sm mt-1">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              aria-label="Close lightbox"
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 p-2 rounded bg-[#181818] border border-[#292929] text-white hover:text-[#E32636]"
            >
              <X size={22} />
            </button>
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full rounded-xl overflow-hidden bg-[#181818] border border-[#292929]"
            >
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="w-full max-h-[75vh] object-cover"
              />
              <div className="p-4">
                <span className="text-[10px] uppercase tracking-widest text-[#E32636]">
                  {lightbox.category}
                </span>
                <p className="font-heading font-semibold text-white mt-0.5">
                  {lightbox.title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. Why Choose Auto Bros */}
      <section
        id="about"
        className="py-24 bg-[#111111] border-y border-[#292929]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="rounded-xl overflow-hidden border border-[#292929]">
            <img
              src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1000&q=80"
              alt="Detailer polishing a luxury vehicle"
              loading="lazy"
              className="w-full h-[470px] object-cover"
            />
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E32636]">
              Why Choose Auto Bros
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-white mt-3 leading-tight">
              Care That Goes Beyond The Surface.
            </h2>

            <div className="mt-7 space-y-3.5">
              {[
                {
                  title: "Attention to Detail",
                  desc: "Careful attention to the appearance of your vehicle.",
                },
                {
                  title: "Interior & Exterior Care",
                  desc: "Services covering both the inside and outside of your vehicle.",
                },
                {
                  title: "Convenient Location",
                  desc: "Visit us at our Riverside, Illinois location.",
                },
                {
                  title: "Customer Convenience",
                  desc: "Easy communication through phone, email, and Facebook.",
                },
                {
                  title: "Professional Appearance",
                  desc: "A focus on giving every vehicle a clean, refreshed appearance.",
                },
              ].map((item, idx) => (
                <div
                  key={item.title}
                  className="p-4 rounded-lg bg-[#181818] border border-[#292929] flex items-start gap-4"
                >
                  <span className="font-heading font-bold text-xs text-[#E32636] mt-1">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-white text-sm sm:text-base">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A0A0A0] mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. How It Works */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E32636]">
              Simple Process
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-white mt-2">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "STEP 01",
                title: "Get In Touch",
                desc: "Contact AutoBros to discuss your vehicle and detailing requirements.",
              },
              {
                step: "STEP 02",
                title: "Choose Your Service",
                desc: "Select the detailing service that suits your vehicle.",
              },
              {
                step: "STEP 03",
                title: "Enjoy The Finish",
                desc: "Visit the Riverside location and enjoy a refreshed vehicle.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="p-8 rounded-xl bg-[#181818] border border-[#292929] hover:border-[#E32636]/50 transition-colors"
              >
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E32636]">
                  {s.step}
                </span>
                <h3 className="font-heading font-bold uppercase text-xl text-white mt-3">
                  {s.title}
                </h3>
                <p className="text-sm text-[#A0A0A0] mt-3 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="#booking"
              className="inline-flex items-center gap-2 bg-[#E32636] hover:bg-[#C71D2C] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded transition-all"
            >
              Ready To Give Your Car Some Love?
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 9. Location & Contact Section */}
      <section
        id="location"
        className="py-24 bg-[#111111] border-y border-[#292929]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E32636]">
              Visit &amp; Connect
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-white mt-2">
              Find Your Way To Auto Bros.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-[#181818] border border-[#292929] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <h3 className="font-heading font-bold text-xl text-white">
                    AutoBros Car Detailing
                  </h3>
                  <p className="text-sm text-[#C4C4C4] mt-2 leading-relaxed">
                    147 Lawton Rd,
                    <br />
                    Riverside, IL 60546,
                    <br />
                    United States
                  </p>
                </div>

                <div className="space-y-3 text-sm">
                  <a
                    href="tel:17082877379"
                    className="flex items-center gap-3 text-[#C4C4C4] hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#E32636] shrink-0" />
                    <span>1 (708) 287-7379</span>
                  </a>
                  <a
                    href="mailto:Autobroscardetailing@gmail.com"
                    className="flex items-center gap-3 text-[#C4C4C4] hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#E32636] shrink-0" />
                    <span>Autobroscardetailing@gmail.com</span>
                  </a>
                  <div className="flex items-start gap-3 text-[#C4C4C4]">
                    <Clock className="w-4 h-4 text-[#E32636] shrink-0 mt-0.5" />
                    <span>
                      Reported Business Hours: 8:00 AM – 8:00 PM (confirm
                      current availability)
                    </span>
                  </div>
                  <a
                    href="https://www.facebook.com/myautobros/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[#C4C4C4] hover:text-white transition-colors"
                  >
                    <FacebookIcon className="w-4 h-4 text-[#E32636] shrink-0" />
                    <span>facebook.com/myautobros</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-8 pt-6 border-t border-[#292929]">
                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#E32636] hover:bg-[#C71D2C] text-white text-[11px] font-semibold uppercase tracking-wider py-3 px-2 rounded transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Get Directions
                </a>
                <a
                  href="tel:17082877379"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#111111] hover:bg-[#222222] border border-[#292929] text-white text-[11px] font-semibold uppercase tracking-wider py-3 px-2 rounded transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E32636]" />
                  Call Auto Bros
                </a>
                <a
                  href="mailto:Autobroscardetailing@gmail.com"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#111111] hover:bg-[#222222] border border-[#292929] text-white text-[11px] font-semibold uppercase tracking-wider py-3 px-2 rounded transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#E32636]" />
                  Email Us
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[380px] rounded-xl overflow-hidden border border-[#292929] bg-[#181818]">
              <iframe
                title="AutoBros Car Detailing Location Map"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[380px] border-0 grayscale contrast-125"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 10. Booking Section */}
      <section
        id="booking"
        className="py-24 bg-gradient-to-b from-[#080808] via-[#12090A] to-[#080808]"
      >
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E32636]">
              Appointment Request
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-white mt-2">
              Let's Make Your Car Look Amazing.
            </h2>
            <p className="text-[#A0A0A0] mt-4 max-w-2xl mx-auto text-sm sm:text-base">
              Tell us about your vehicle and the service you're interested in.
              Get in touch with AutoBros to discuss your detailing appointment.
            </p>
          </div>

          <div className="bg-[#181818] border border-[#292929] rounded-2xl p-6 sm:p-10 shadow-2xl">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-[#E32636]/15 border border-[#E32636]/40 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-8 h-8 text-[#E32636]" />
                </div>
                <h3 className="font-heading font-bold uppercase text-2xl text-white">
                  Booking Details Prepared
                </h3>
                <p className="text-sm text-[#C4C4C4] max-w-lg mx-auto mt-3 leading-relaxed">
                  No automated booking backend is currently connected to this
                  form. To confirm your{" "}
                  <span className="text-white font-semibold">
                    {formValues.service}
                  </span>{" "}
                  request for your{" "}
                  <span className="text-white font-semibold">
                    {formValues.vehicleMake} {formValues.vehicleModel}
                  </span>
                  , please contact AutoBros directly:
                </p>
                <div className="flex flex-wrap justify-center gap-4 mt-6">
                  <a
                    href="tel:17082877379"
                    className="inline-flex items-center gap-2 bg-[#E32636] hover:bg-[#C71D2C] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded"
                  >
                    <Phone className="w-4 h-4" /> Call 1 (708) 287-7379
                  </a>
                  <a
                    href="mailto:Autobroscardetailing@gmail.com"
                    className="inline-flex items-center gap-2 bg-[#111111] border border-[#292929] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded"
                  >
                    <Mail className="w-4 h-4 text-[#E32636]" /> Email AutoBros
                  </a>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-xs uppercase tracking-wider text-[#A0A0A0] hover:text-white underline"
                >
                  Edit or Submit Another Form
                </button>
              </div>
            ) : (
              <form onSubmit={validateAndSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C4C4C4] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={formValues.fullName}
                      onChange={(e) =>
                        setFormValues({ ...formValues, fullName: e.target.value })
                      }
                      placeholder="Your full name"
                      className="w-full bg-[#111111] border border-[#292929] rounded-lg px-4 py-3 text-sm text-white placeholder-[#666] focus:outline-none focus:border-[#E32636]"
                    />
                    {formErrors.fullName && (
                      <p className="text-xs text-[#E32636] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {formErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C4C4C4] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={formValues.phone}
                      onChange={(e) =>
                        setFormValues({ ...formValues, phone: e.target.value })
                      }
                      placeholder="1 (708) 000-0000"
                      className="w-full bg-[#111111] border border-[#292929] rounded-lg px-4 py-3 text-sm text-white placeholder-[#666] focus:outline-none focus:border-[#E32636]"
                    />
                    {formErrors.phone && (
                      <p className="text-xs text-[#E32636] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {formErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C4C4C4] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formValues.email}
                      onChange={(e) =>
                        setFormValues({ ...formValues, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="w-full bg-[#111111] border border-[#292929] rounded-lg px-4 py-3 text-sm text-white placeholder-[#666] focus:outline-none focus:border-[#E32636]"
                    />
                    {formErrors.email && (
                      <p className="text-xs text-[#E32636] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C4C4C4] mb-1.5">
                      Vehicle Type
                    </label>
                    <select
                      value={formValues.vehicleType}
                      onChange={(e) =>
                        setFormValues({
                          ...formValues,
                          vehicleType: e.target.value,
                        })
                      }
                      className="w-full bg-[#111111] border border-[#292929] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E32636]"
                    >
                      <option value="Sedan">Sedan</option>
                      <option value="Coupe / Sports Car">Coupe / Sports Car</option>
                      <option value="SUV / Crossover">SUV / Crossover</option>
                      <option value="Truck">Truck</option>
                      <option value="Van / Other">Van / Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C4C4C4] mb-1.5">
                      Vehicle Make *
                    </label>
                    <input
                      type="text"
                      value={formValues.vehicleMake}
                      onChange={(e) =>
                        setFormValues({
                          ...formValues,
                          vehicleMake: e.target.value,
                        })
                      }
                      placeholder="e.g. BMW"
                      className="w-full bg-[#111111] border border-[#292929] rounded-lg px-4 py-3 text-sm text-white placeholder-[#666] focus:outline-none focus:border-[#E32636]"
                    />
                    {formErrors.vehicleMake && (
                      <p className="text-xs text-[#E32636] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {formErrors.vehicleMake}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C4C4C4] mb-1.5">
                      Vehicle Model *
                    </label>
                    <input
                      type="text"
                      value={formValues.vehicleModel}
                      onChange={(e) =>
                        setFormValues({
                          ...formValues,
                          vehicleModel: e.target.value,
                        })
                      }
                      placeholder="e.g. M4"
                      className="w-full bg-[#111111] border border-[#292929] rounded-lg px-4 py-3 text-sm text-white placeholder-[#666] focus:outline-none focus:border-[#E32636]"
                    />
                    {formErrors.vehicleModel && (
                      <p className="text-xs text-[#E32636] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {formErrors.vehicleModel}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C4C4C4] mb-1.5">
                      Desired Service
                    </label>
                    <select
                      value={formValues.service}
                      onChange={(e) =>
                        setFormValues({ ...formValues, service: e.target.value })
                      }
                      className="w-full bg-[#111111] border border-[#292929] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E32636]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.number} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C4C4C4] mb-1.5">
                      Preferred Appointment Date
                    </label>
                    <input
                      type="date"
                      value={formValues.date}
                      onChange={(e) =>
                        setFormValues({ ...formValues, date: e.target.value })
                      }
                      className="w-full bg-[#111111] border border-[#292929] rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E32636]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#C4C4C4] mb-1.5">
                    Additional Details
                  </label>
                  <textarea
                    rows={3}
                    value={formValues.details}
                    onChange={(e) =>
                      setFormValues({ ...formValues, details: e.target.value })
                    }
                    placeholder="Share vehicle condition notes or preferred time..."
                    className="w-full bg-[#111111] border border-[#292929] rounded-lg px-4 py-3 text-sm text-white placeholder-[#666] focus:outline-none focus:border-[#E32636] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#E32636] hover:bg-[#C71D2C] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] py-4 rounded transition-all shadow-lg shadow-[#E32636]/25"
                >
                  Review Booking Request
                </button>

                <div className="pt-3 flex flex-wrap items-center justify-center gap-6 text-xs text-[#A0A0A0]">
                  <a
                    href="tel:17082877379"
                    className="hover:text-white flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#E32636]" /> 1 (708)
                    287-7379
                  </a>
                  <a
                    href="mailto:Autobroscardetailing@gmail.com"
                    className="hover:text-white flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#E32636]" />{" "}
                    Autobroscardetailing@gmail.com
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 11. FAQ Section */}
      <section className="py-24 bg-[#111111] border-t border-[#292929]">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E32636]">
              FAQ
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-white mt-2">
              Common Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl bg-[#181818] border border-[#292929] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-heading font-semibold text-sm sm:text-base text-white pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#E32636] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm text-[#A0A0A0] leading-relaxed border-t border-[#292929]/70 pt-4">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. Final Call To Action */}
      <section className="relative py-28 overflow-hidden border-t border-[#292929]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#080808]/85" />
        <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-8 text-center">
          <h2 className="font-heading font-bold uppercase text-4xl sm:text-6xl text-white leading-[1.03]">
            Your Car.
            <br />
            <span className="text-[#C4C4C4]">Your Style.</span>
            <br />
            <span className="text-[#E32636]">Our Detailing.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A0A0A0] mt-5">
            Give your vehicle the attention it deserves.
          </p>
          <a
            href="#booking"
            className="mt-8 inline-flex items-center gap-2 bg-[#E32636] hover:bg-[#C71D2C] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-9 py-4 rounded transition-all shadow-lg shadow-[#E32636]/30"
          >
            Book Your Detail Today
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="bg-[#080808] border-t border-[#292929] pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#292929]">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded bg-[#E32636] flex items-center justify-center font-heading font-bold text-xs text-white">
                  AB
                </div>
                <span className="font-heading font-bold tracking-[0.16em] uppercase text-white">
                  AUTO BROS
                </span>
              </div>
              <p className="text-xs text-[#A0A0A0] leading-relaxed">
                Professional automotive detailing studio serving Riverside,
                Chicago, and surrounding Chicagoland communities in Illinois.
              </p>
            </div>

            <div>
              <h4 className="font-heading font-semibold uppercase text-xs tracking-[0.18em] text-[#C4C4C4] mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-xs text-[#A0A0A0] hover:text-[#E32636] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold uppercase text-xs tracking-[0.18em] text-[#C4C4C4] mb-4">
                Services
              </h4>
              <ul className="space-y-2.5">
                {SERVICES.map((s) => (
                  <li key={s.number}>
                    <a
                      href="#services"
                      onClick={() => selectServiceAndScroll(s.title)}
                      className="text-xs text-[#A0A0A0] hover:text-[#E32636] transition-colors"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold uppercase text-xs tracking-[0.18em] text-[#C4C4C4] mb-4">
                Contact &amp; Hours
              </h4>
              <ul className="space-y-3 text-xs text-[#A0A0A0]">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#E32636] shrink-0 mt-0.5" />
                  <span>147 Lawton Rd, Riverside, IL 60546, USA</span>
                </li>
                <li>
                  <a
                    href="tel:17082877379"
                    className="flex items-center gap-2 hover:text-white"
                  >
                    <Phone className="w-4 h-4 text-[#E32636] shrink-0" />
                    <span>1 (708) 287-7379</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:Autobroscardetailing@gmail.com"
                    className="flex items-center gap-2 hover:text-white break-all"
                  >
                    <Mail className="w-4 h-4 text-[#E32636] shrink-0" />
                    <span>Autobroscardetailing@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/myautobros/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-white"
                  >
                    <FacebookIcon className="w-4 h-4 text-[#E32636] shrink-0" />
                    <span>Facebook: @myautobros</span>
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#E32636] shrink-0 mt-0.5" />
                  <span>Reported Hours: 8:00 AM – 8:00 PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A0A0A0]">
            <p>&copy; 2026 AutoBros Car Detailing. All Rights Reserved.</p>
            <p className="font-heading uppercase tracking-[0.18em] text-[#C4C4C4]">
              Detailing Done With Attention.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;