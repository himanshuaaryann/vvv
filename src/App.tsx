import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Phone,
  MapPin,
  Bed,
  Bath,
  Maximize,
  Star,
  Users,
  Award,
  ShieldCheck,
  Handshake,
  FileCheck,
  DollarSign,
  Clock,
  Building2,
  TreePine,
  Warehouse,
  Landmark,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  Search,
  ArrowRight,
  MessageCircle,
  Mail,
  Send,
  CheckCircle2,
  HeartHandshake,
  Gavel,
  TrendingUp,
  User,
} from "lucide-react";

/* ─────────────── DATA ─────────────── */
const properties = [
  {
    id: 1,
    title: "4 BHK Luxury Kothi",
    location: "Ranjit Avenue, Amritsar",
    type: "Luxury Home",
    price: "₹1.85 Cr",
    details: "4 Bed · 4 Bath · 3,600 sq ft",
    image: "/images/property1.jpg",
  },
  {
    id: 2,
    title: "3 BHK Premium Apartment",
    location: "Green Avenue, Amritsar",
    type: "Apartment",
    price: "₹78 Lakh",
    details: "3 Bed · 3 Bath · 1,650 sq ft · Gated Society",
    image: "/images/property2.jpg",
  },
  {
    id: 3,
    title: "Farmhouse with Land",
    location: "Amritsar–Batala Road",
    type: "Farmhouse",
    price: "₹2.6 Cr",
    details: "4 Acres · Farmhouse + Orchard",
    image: "/images/property3.jpg",
  },
  {
    id: 4,
    title: "Commercial Plot",
    location: "GT Road, Amritsar",
    type: "Commercial",
    price: "₹1.4 Cr",
    details: "500 sq yd · Main Road Frontage",
    image: "/images/property4.jpg",
  },
  {
    id: 5,
    title: "Independent Villa",
    location: "Golden Avenue, Amritsar",
    type: "Villa",
    price: "₹2.95 Cr",
    details: "5 Bed · 5 Bath · 5,400 sq ft",
    image: "/images/property5.jpg",
  },
  {
    id: 6,
    title: "Corner Residential Plot",
    location: "Mall Road, Amritsar",
    type: "Plot",
    price: "₹95 Lakh",
    details: "300 sq yd · Corner Plot",
    image: "/images/property6.jpg",
  },
];

const categories = [
  { icon: Building2, title: "Apartments", desc: "Modern flats in prime Amritsar neighborhoods" },
  { icon: Home, title: "Villas", desc: "Spacious independent villas built for luxury living" },
  { icon: Landmark, title: "Commercial Plots", desc: "Prime commercial land for business investment" },
  { icon: TreePine, title: "Farmhouses", desc: "Peaceful getaways with open land and greenery" },
  { icon: Warehouse, title: "Luxury Homes", desc: "Premium kothis and bungalows for elite living" },
];

const whyChoose = [
  { icon: ShieldCheck, title: "Verified Properties", desc: "Every listing is personally verified before it goes live." },
  { icon: Award, title: "Expert Guidance", desc: "5+ years of hands-on market expertise across Amritsar, Batala, and Pathankot." },
  { icon: Handshake, title: "Loan Assistance", desc: "End-to-end help securing the right home loan." },
  { icon: Gavel, title: "Legal Support", desc: "Complete documentation and registry support." },
  { icon: DollarSign, title: "Transparent Pricing", desc: "No hidden charges, no surprises." },
  { icon: Clock, title: "Fast Documentation", desc: "Paperwork handled quickly so deals close on time." },
];

const services = [
  { icon: Search, title: "Property Buying Assistance", desc: "Find your dream property with our expert guidance and curated listings." },
  { icon: TrendingUp, title: "Property Selling & Marketing", desc: "Maximize your property's visibility and get the best market price." },
  { icon: KeyIcon, title: "Rental & Leasing Services", desc: "Hassle-free rental solutions for both landlords and tenants." },
  { icon: Handshake, title: "Home Loan Assistance", desc: "Navigate banking partners and paperwork with our dedicated support." },
  { icon: FileCheck, title: "Legal & Documentation Support", desc: "Complete legal assistance from agreement to final registry." },
  { icon: DollarSign, title: "Property Valuation & Consultation", desc: "Accurate market valuation and investment advice from experts." },
];

const testimonials = [
  {
    name: "Vipin Bedi",
    stars: 5,
    text: "The team's expert advice helped me make a great property investment. Professional, seamless, and genuinely trustworthy throughout.",
  },
  {
    name: "Shubam Trehan",
    stars: 5,
    text: "A professional, well-run office where the client always comes first. The team stays on top of the market and is easy to recommend for any real estate need in the region.",
  },
  {
    name: "Arun Jayee",
    stars: 5,
    text: "Simply the best property dealer in Amritsar.",
  },
];

const faqs = [
  {
    q: "Do you help with home loans?",
    a: "Yes — we assist clients in securing home loans through our banking partners, from paperwork to approval.",
  },
  {
    q: "Are all listed properties verified?",
    a: "Yes — every property is personally verified by our team before it's listed.",
  },
  {
    q: "Can I schedule a site visit?",
    a: "Yes — contact us and we'll arrange a visit at a time that works for you.",
  },
  {
    q: "Do you charge brokerage or commission?",
    a: "Our terms are transparent and discussed upfront before any transaction — no hidden charges.",
  },
  {
    q: "Which areas do you cover?",
    a: "We primarily operate across Amritsar, Batala, and Pathankot.",
  },
  {
    q: "Do you help with legal paperwork and registry?",
    a: "Yes — our team provides complete legal and documentation support through to final registry.",
  },
];

const galleryImages = [
  "/images/gallery1.jpg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
  "/images/property1.jpg",
  "/images/property5.jpg",
  "/images/property3.jpg",
  "/images/property2.jpg",
  "/images/property4.jpg",
];

/* ─────────────── HELPERS ─────────────── */
function KeyIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7.5" cy="15.5" r="5.5" />
      <path d="m21 2-9.6 9.6" />
      <path d="m15.5 7.5 3 3L22 7l-3-3" />
    </svg>
  );
}

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

/* ─────────────── SECTIONS ─────────────── */

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Properties", href: "#properties" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 shrink-0">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${scrolled ? "bg-navy" : "bg-white/20 backdrop-blur-sm"}`}>
              <Home className={`w-5 h-5 ${scrolled ? "text-gold" : "text-white"}`} />
            </div>
            <div className="leading-tight">
              <div className={`font-heading font-bold text-sm sm:text-base tracking-tight ${scrolled ? "text-navy" : "text-white"}`}>
                Sodhi Property
              </div>
              <div className={`font-heading font-bold text-sm sm:text-base tracking-tight ${scrolled ? "text-navy" : "text-white"}`}>
                Linkers
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-gold ${
                  scrolled ? "text-charcoal" : "text-white/90"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-4">
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${scrolled ? "bg-navy/5 text-navy" : "bg-white/15 text-white backdrop-blur-sm"}`}>
              <Star className="w-3.5 h-3.5 fill-gold text-gold" />
              4.8
            </div>
            <a
              href="tel:07009493756"
              className="flex items-center gap-2 bg-gold hover:bg-gold-light text-white text-sm font-semibold px-4 py-2.5 rounded-full transition-all hover:scale-105"
            >
              <Phone className="w-4 h-4" />
              07009493756
            </a>
            <a
              href="https://wa.me/917009493756"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2.5 rounded-full transition-all hover:scale-105"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg ${scrolled ? "text-navy" : "text-white"}`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t shadow-lg overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-charcoal font-medium rounded-lg hover:bg-cream transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 flex flex-col gap-2">
                <a
                  href="tel:07009493756"
                  className="flex items-center justify-center gap-2 bg-gold text-white font-semibold px-4 py-3 rounded-full"
                >
                  <Phone className="w-4 h-4" />
                  Call 07009493756
                </a>
                <a
                  href="https://wa.me/917009493756"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-600 text-white font-semibold px-4 py-3 rounded-full"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const [location, setLocation] = useState("All Locations");
  const [propType, setPropType] = useState("All Types");
  const [budget, setBudget] = useState("Any Budget");

  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-screen flex items-end pb-8 lg:pb-0">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero.jpg"
          alt="Premium property in Amritsar"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 lg:pt-40 pb-8 lg:pb-32">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-2xl"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-gold/20 backdrop-blur-sm text-gold px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            <Star className="w-4 h-4 fill-gold" />
            Best Property Dealer in Amritsar
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] mb-6"
          >
            Find Your Perfect Property in{" "}
            <span className="text-gold">Amritsar</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-white/80 text-base sm:text-lg lg:text-xl max-w-xl mb-8 leading-relaxed"
          >
            Verified homes, plots, and commercial properties — handpicked by Amritsar's most trusted property consultants.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 mb-12">
            <a
              href="#properties"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold px-7 py-3.5 rounded-full transition-all hover:scale-105 shadow-lg shadow-gold/25"
            >
              Explore Properties
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white text-white font-semibold px-7 py-3.5 rounded-full transition-all hover:bg-white/10"
            >
              Contact Us
            </a>
          </motion.div>
        </motion.div>

        {/* Search Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto lg:mx-0"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-text uppercase tracking-wider mb-2">
                Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-10 pr-8 py-3 bg-cream border border-cream-dark rounded-xl text-charcoal font-medium text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-gold/40"
                >
                  <option>All Locations</option>
                  <option>Ranjit Avenue</option>
                  <option>Green Avenue</option>
                  <option>Golden Avenue</option>
                  <option>Mall Road</option>
                  <option>GT Road</option>
                  <option>Batala Road</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-text pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-text uppercase tracking-wider mb-2">
                Property Type
              </label>
              <div className="relative">
                <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                <select
                  value={propType}
                  onChange={(e) => setPropType(e.target.value)}
                  className="w-full pl-10 pr-8 py-3 bg-cream border border-cream-dark rounded-xl text-charcoal font-medium text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-gold/40"
                >
                  <option>All Types</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Luxury Home</option>
                  <option>Plot</option>
                  <option>Farmhouse</option>
                  <option>Commercial</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-text pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-text uppercase tracking-wider mb-2">
                Budget
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full pl-10 pr-8 py-3 bg-cream border border-cream-dark rounded-xl text-charcoal font-medium text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-gold/40"
                >
                  <option>Any Budget</option>
                  <option>Below ₹50 Lakh</option>
                  <option>₹50 Lakh – ₹1 Cr</option>
                  <option>₹1 Cr – ₹2 Cr</option>
                  <option>₹2 Cr – ₹3 Cr</option>
                  <option>Above ₹3 Cr</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-text pointer-events-none" />
              </div>
            </div>

            <div className="flex items-end">
              <button className="w-full flex items-center justify-center gap-2 bg-navy hover:bg-navy-light text-white font-bold py-3 rounded-xl transition-all hover:scale-[1.02] shadow-lg">
                <Search className="w-4 h-4" />
                Search
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatsBar() {
  const stats = [
    { icon: Clock, value: "5+", label: "Years of Experience" },
    { icon: Users, value: "500+", label: "Happy Clients" },
    { icon: Home, value: "1000+", label: "Properties Sold" },
    { icon: Star, value: "4.8", label: "Google Rating", star: true },
  ];

  return (
    <section className="bg-navy py-8 lg:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="flex items-center gap-4 justify-center lg:justify-start"
            >
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <stat.icon className="w-6 h-6 text-gold" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-2xl lg:text-3xl font-heading font-bold text-white">
                    {stat.value}
                  </span>
                  {stat.star && <Star className="w-5 h-5 fill-gold text-gold" />}
                </div>
                <p className="text-white/60 text-sm font-medium">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedProperties() {
  return (
    <section id="properties" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="text-center mb-12 lg:mb-16"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 text-gold font-semibold text-sm uppercase tracking-widest mb-3">
            <div className="w-8 h-0.5 bg-gold" />
            Featured Listings
            <div className="w-8 h-0.5 bg-gold" />
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-4"
          >
            The Perfect Way to Find Your Perfect Home
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-gray-text text-base lg:text-lg max-w-2xl mx-auto">
            Handpicked premium properties across Amritsar's finest locations.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {properties.map((prop) => (
            <motion.div
              key={prop.id}
              variants={fadeInUp}
              whileHover={{ y: -6 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-cream-dark"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={prop.image}
                  alt={prop.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="ribbon">Featured</div>
                <div className="absolute bottom-3 right-3 bg-navy/80 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {prop.type}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-bold text-lg text-navy mb-1 group-hover:text-gold transition-colors">
                  {prop.title}
                </h3>
                <div className="flex items-center gap-1.5 text-gray-text text-sm mb-3">
                  <MapPin className="w-3.5 h-3.5 text-gold" />
                  {prop.location}
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-text mb-4 flex-wrap">
                  {prop.details.split(" · ").map((d, i) => (
                    <span key={i} className="flex items-center gap-1 bg-cream px-2 py-1 rounded-md">
                      {d.includes("Bed") && <Bed className="w-3 h-3 text-gold" />}
                      {d.includes("Bath") && <Bath className="w-3 h-3 text-gold" />}
                      {d.includes("sq") && <Maximize className="w-3 h-3 text-gold" />}
                      {d.includes("Acres") && <TreePine className="w-3 h-3 text-gold" />}
                      {d.includes("Gated") && <ShieldCheck className="w-3 h-3 text-gold" />}
                      {d.includes("yd") && <Maximize className="w-3 h-3 text-gold" />}
                      {d.includes("Frontage") && <Landmark className="w-3 h-3 text-gold" />}
                      {d.includes("Orchard") && <TreePine className="w-3 h-3 text-gold" />}
                      {d.includes("Corner") && <Maximize className="w-3 h-3 text-gold" />}
                      <span>{d}</span>
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-cream-dark">
                  <span className="font-heading font-bold text-xl text-navy">{prop.price}</span>
                  <button className="text-gold font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    View Details <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function PropertyCategories() {
  return (
    <section className="py-16 lg:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="text-center mb-12 lg:mb-16"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 text-gold font-semibold text-sm uppercase tracking-widest mb-3">
            <div className="w-8 h-0.5 bg-gold" />
            Browse by Category
            <div className="w-8 h-0.5 bg-gold" />
          </motion.div>
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy">
            What Are You Looking For?
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
        >
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 border border-cream-dark cursor-pointer group"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-navy/5 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                <cat.icon className="w-7 h-7 text-navy group-hover:text-gold transition-colors" />
              </div>
              <h3 className="font-heading font-bold text-navy mb-2">{cat.title}</h3>
              <p className="text-gray-text text-sm leading-relaxed">{cat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="text-center mb-12 lg:mb-16"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 text-gold font-semibold text-sm uppercase tracking-widest mb-3">
            <div className="w-8 h-0.5 bg-gold" />
            Why Us
            <div className="w-8 h-0.5 bg-gold" />
          </motion.div>
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-3">
            Why Choose Sodhi Property Linkers
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-gray-text text-base lg:text-lg">
            Best Property Dealer in Amritsar
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {whyChoose.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="bg-cream rounded-2xl p-6 lg:p-8 border border-cream-dark hover:border-gold/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center mb-5 group-hover:bg-gold transition-colors">
                <item.icon className="w-6 h-6 text-gold group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-heading font-bold text-lg text-navy mb-2">{item.title}</h3>
              <p className="text-gray-text text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="text-center mb-12 lg:mb-16"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 text-gold font-semibold text-sm uppercase tracking-widest mb-3">
            <div className="w-8 h-0.5 bg-gold" />
            What We Offer
            <div className="w-8 h-0.5 bg-gold" />
          </motion.div>
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy">
            Our Services
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((svc, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-6 lg:p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-cream-dark group"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold transition-colors">
                <svc.icon className="w-6 h-6 text-gold group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-heading font-bold text-lg text-navy mb-2">{svc.title}</h3>
              <p className="text-gray-text text-sm leading-relaxed">{svc.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function AboutUs() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-navy flex items-center justify-center shrink-0">
                <span className="font-heading font-bold text-2xl text-gold">S</span>
              </div>
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy">
                  About Sodhi Property Linkers
                </h2>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-4 text-gray-text leading-relaxed">
              <p>
                Founded in 2020 by Sanjeev Sodhi, Sodhi Property Linkers began with one goal: to make buying and selling property in Amritsar transparent, honest, and stress-free.
              </p>
              <p>
                What started as a small local property consultancy has grown into one of the most trusted real estate names in the region, having guided over 500 happy clients through 1000+ successful property transactions.
              </p>
              <p>
                Our mission is to be the most reliable property partner across Amritsar, Batala, and Pathankot — known for verified listings, honest advice, and complete support from the first visit to the final registry.
              </p>
              <p>
                Every client gets the same commitment: expert guidance, transparent pricing, and a team that treats their property decisions like our own.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-8 pt-6 border-t border-cream-dark">
              <p className="font-heading font-bold text-navy text-lg">
                Founder – Sanjeev Sodhi
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/property5.jpg"
                alt="Premium property"
                className="w-full h-80 lg:h-[480px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-navy text-white rounded-2xl p-6 shadow-xl hidden lg:block">
              <div className="font-heading font-bold text-3xl text-gold mb-1">5+</div>
              <div className="text-sm text-white/80">Years of Excellence</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="py-16 lg:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="text-center mb-12 lg:mb-16"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 text-gold font-semibold text-sm uppercase tracking-widest mb-3">
            <div className="w-8 h-0.5 bg-gold" />
            Portfolio
            <div className="w-8 h-0.5 bg-gold" />
          </motion.div>
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy">
            Property Gallery
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4"
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ scale: 1.03 }}
              className={`relative rounded-xl overflow-hidden shadow-md group cursor-pointer ${
                i === 0 ? "col-span-2 row-span-2" : ""
              }`}
            >
              <img
                src={img}
                alt={`Property ${i + 1}`}
                className="w-full h-48 sm:h-56 lg:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/30 transition-colors duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="text-center mb-12 lg:mb-16"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 text-gold font-semibold text-sm uppercase tracking-widest mb-3">
            <div className="w-8 h-0.5 bg-gold" />
            Testimonials
            <div className="w-8 h-0.5 bg-gold" />
          </motion.div>
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-4">
            What Our Clients Say
          </motion.h2>
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-navy/5 px-5 py-2 rounded-full">
            <Star className="w-5 h-5 fill-gold text-gold" />
            <span className="font-heading font-bold text-navy">4.8</span>
            <span className="text-gray-text text-sm">Google Rating</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="bg-cream rounded-2xl p-6 lg:p-8 border border-cream-dark hover:border-gold/30 transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <Star key={si} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-charcoal leading-relaxed mb-6 text-sm lg:text-base">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center">
                  <User className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-heading font-bold text-navy text-sm">{t.name}</p>
                  <p className="text-gray-text text-xs">Verified Client</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 lg:py-24 bg-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="text-center mb-12 lg:mb-16"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 text-gold font-semibold text-sm uppercase tracking-widest mb-3">
            <div className="w-8 h-0.5 bg-gold" />
            FAQ
            <div className="w-8 h-0.5 bg-gold" />
          </motion.div>
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy">
            Frequently Asked Questions
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="space-y-4"
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="bg-white rounded-xl border border-cream-dark overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 lg:p-6 text-left"
              >
                <span className="font-heading font-semibold text-navy text-sm lg:text-base pr-4">
                  {faq.q}
                </span>
                {openIndex === i ? (
                  <ChevronUp className="w-5 h-5 text-gold shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-text shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 lg:px-6 pb-5 lg:pb-6 text-gray-text text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    interest: "Apartments",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="text-center mb-12 lg:mb-16"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 text-gold font-semibold text-sm uppercase tracking-widest mb-3">
            <div className="w-8 h-0.5 bg-gold" />
            Get in Touch
            <div className="w-8 h-0.5 bg-gold" />
          </motion.div>
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy">
            Contact Us
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-8">
              <h3 className="font-heading font-bold text-2xl text-navy mb-2">Sodhi Property Linkers</h3>
              <p className="text-gray-text">Best Property Dealer in Amritsar</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-5 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-navy/5 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-navy text-sm">Address</p>
                  <p className="text-gray-text text-sm leading-relaxed">
                    Near Golden Gate, Baba Phoola Singh, Amritsar Cantt., Punjab 143006, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-navy/5 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-navy text-sm">Phone / WhatsApp</p>
                  <a href="tel:07009493756" className="text-gray-text text-sm hover:text-gold transition-colors">
                    07009493756
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-navy/5 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-navy text-sm">Email</p>
                  <p className="text-gray-text text-sm">sodhipropertylinkers@gmail.com</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-3 mb-8">
              <a
                href="tel:07009493756"
                className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold px-6 py-3 rounded-full transition-all hover:scale-105 shadow-lg"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href="https://wa.me/917009493756"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-full transition-all hover:scale-105 shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </motion.div>

            {/* Map */}
            <motion.div variants={fadeInUp} className="rounded-2xl overflow-hidden shadow-lg border border-cream-dark">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3397.3!2d74.87!3d31.63!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391964aa569e735b%3A0x6f2c5d5e6b0e5c5d!2sGolden%20Gate%2C%20Amritsar%20Cantt%2C%20Amritsar%2C%20Punjab!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sodhi Property Linkers Location"
              />
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="bg-cream rounded-2xl p-6 lg:p-8 border border-cream-dark"
          >
            <h3 className="font-heading font-bold text-xl text-navy mb-6">Send an Enquiry</h3>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 rounded-xl p-6 text-center"
              >
                <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <h4 className="font-heading font-bold text-green-800 mb-1">Thank You!</h4>
                <p className="text-green-700 text-sm">We will get back to you shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-cream-dark rounded-xl text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-cream-dark rounded-xl text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
                    placeholder="Your phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">Property Interest</label>
                  <div className="relative">
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-cream-dark rounded-xl text-charcoal text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-gold/40"
                    >
                      <option>Apartments</option>
                      <option>Villas</option>
                      <option>Commercial Plots</option>
                      <option>Farmhouses</option>
                      <option>Luxury Homes</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-text pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy mb-2">Message</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-cream-dark rounded-xl text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-navy hover:bg-navy-light text-white font-bold py-3.5 rounded-xl transition-all hover:scale-[1.02] shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  Submit Enquiry
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                <Home className="w-5 h-5 text-gold" />
              </div>
              <div className="leading-tight">
                <div className="font-heading font-bold text-white text-sm">Sodhi Property</div>
                <div className="font-heading font-bold text-white text-sm">Linkers</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Best Property Dealer in Amritsar. Trusted by 500+ happy clients for verified listings and expert guidance.
            </p>
            <div className="flex items-center gap-2 text-gold">
              <Star className="w-4 h-4 fill-gold" />
              <span className="font-bold text-sm">4.8</span>
              <span className="text-white/50 text-sm">Google Rating</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {["Home", "Properties", "About Us", "Services", "Testimonials", "FAQ", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(" ", "-")}`}
                    className="text-white/60 text-sm hover:text-gold transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Our Services</h4>
            <ul className="space-y-2.5">
              {[
                "Property Buying",
                "Property Selling",
                "Rental & Leasing",
                "Home Loan Assistance",
                "Legal Support",
                "Property Valuation",
              ].map((svc) => (
                <li key={svc}>
                  <span className="text-white/60 text-sm">{svc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">
                  Near Golden Gate, Baba Phoola Singh, Amritsar Cantt., Punjab 143006
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href="tel:07009493756" className="text-white/60 text-sm hover:text-gold transition-colors">
                  07009493756
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span className="text-white/60 text-sm">sodhipropertylinkers@gmail.com</span>
              </li>
            </ul>
            <div className="flex items-center gap-3 mt-5">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors">
                <FacebookIcon className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors">
                <InstagramIcon className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors">
                <LinkedinIcon className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-white/40 text-sm">
            © 2026 Sodhi Property Linkers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function DemoBanner() {
  return (
    <section className="relative py-16 lg:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-gold/40" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h3 variants={fadeInUp} className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
            Your Business Deserves More Than Just a Google Listing.
          </motion.h3>
          <motion.p variants={fadeInUp} className="text-white/80 text-lg mb-8">
            Your website works for you 24/7.
          </motion.p>

          <motion.div variants={fadeInUp} className="space-y-3 mb-10 text-left max-w-md mx-auto">
            {[
              "Build trust with every visitor",
              "Showcase your properties professionally",
              "Collect buyer & seller enquiries automatically",
              "Share one professional link on WhatsApp and social media",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-white/90">
                <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                <span className="text-sm sm:text-base">{item}</span>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeInUp} className="mb-8">
            <p className="text-white/70 text-sm mb-1">Ready to have a website like this for your business?</p>
            <p className="text-white font-semibold">Designed by Himanshu</p>
            <p className="text-gold font-bold text-lg">Growth Network</p>
            <p className="text-white/70 text-sm mt-2 flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              Call / WhatsApp: 8725838779
            </p>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <a
              href="https://wa.me/918725838779?text=Hi%2C%20I'm%20interested%20in%20getting%20a%20website%20like%20this%20for%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-navy font-bold px-8 py-4 rounded-full text-base hover:bg-gold hover:text-white transition-all hover:scale-105 shadow-xl"
            >
              <HeartHandshake className="w-5 h-5" />
              Unlock This Website For Your Business
            </a>
          </motion.div>

          <motion.p variants={fadeInUp} className="text-white/40 text-xs mt-6">
            This is a demo website for Sodhi Property Linkers
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────── MAIN APP ─────────────── */
export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <Hero />
      <StatsBar />
      <FeaturedProperties />
      <PropertyCategories />
      <WhyChooseUs />
      <Services />
      <AboutUs />
      <Gallery />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <DemoBanner />
    </div>
  );
}
