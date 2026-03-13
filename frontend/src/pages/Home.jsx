import React from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs, Autoplay,Pagination } from "swiper/modules";
// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/autoplay";

// Icons (using lucide-react)
import {
  Home,
  Phone,
  Mail,
  MapPin,
  Shield,
  Sparkles,
  Trees,
  Award,
  ChevronRight,
} from "lucide-react";

const App = () => {
  return (
    <div className="font-sans antialiased bg-[#e0e3e8] text-gray-900 overflow-x-hidden">
      {/* Sections wrapper (for scroll margin) */}
      <div className="">
        {/* Section 1: Hero */}
        <SectionHero />

        {/* Section 2: About / Legacy */}
        <SectionLegacy />
        <SectionCarousel />

        {/* Section 3: Bespoke Features / Highlights */}
        <SectionFeatures />

        {/* Section 4: Contact / CTA */}
        <SectionContact />
      </div>
    </div>
  );
};

// Section 1: Hero
const SectionHero = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative h-screen pt-40 md:pt-20 flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-90 to-white"
    >
      {/* Background decorative elements */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-amber-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-4xl">
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full opacity-5 text-primary"
          >
            <path
              fill="currentColor"
              d="M45,-70.6C58.9,-62.7,71.1,-50.2,77.7,-35.1C84.3,-20,85.3,-2.2,80.8,14.1C76.3,30.4,66.3,45.2,53.3,56.1C40.3,67,24.3,74,6.9,73.8C-10.5,73.6,-29.3,66.2,-44.7,54.5C-60.1,42.8,-72.2,26.8,-77.2,8.4C-82.2,-10,-80,-30.8,-68.8,-44.3C-57.6,-57.8,-37.4,-64,-19.6,-69.2C-1.9,-74.4,17.5,-78.6,31.1,-73.8C44.7,-69,52.5,-55.2,45,-70.6Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>
      </motion.div>

      <div className="container relative z-10 mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block bg-amber-100 text-amber-800 text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full mb-6 shadow-sm">
            India's First Concierge Plot Community
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-6 leading-tight"
        >
          Bespoke Lifestyle
          <br />
          <span className="text-primary relative">
            Living Plots
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="absolute -bottom-2 left-0 h-1 bg-amber-500/50 rounded-full"
            ></motion.span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-2xl mx-auto text-gray-600 text-lg md:text-xl mb-10"
        >
          Where individuality meets sophistication. 15-acre premium plotted
          development in Nanjundapuram, Coimbatore.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 25px -5px rgba(4, 120, 87, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold shadow-xl hover:bg-primary-foreground transition flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" /> Explore Plots
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, borderColor: "#065f46" }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-primary text-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-sky-50 transition flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" /> Virtual Tour
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500"
        >
          <span className="flex items-center gap-2">
            <Trees className="w-4 h-4 text-primary" /> 15 Acres Green
          </span>
          <span className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" /> Concierge Service
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" /> Nanjundapuram
          </span>
        </motion.div>
      </div>
    </section>
  );
};

const SectionCarousel = () => {
  const [thumbsSwiper, setThumbsSwiper] = React.useState(null);
  
  // Gallery images
  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
      title: "Sunset Views",
      desc: "Breathtaking evening skies over your future home",
    },
    {
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
      title: "Landscaped Gardens",
      desc: "15 acres of meticulously designed green spaces",
    },
    {
      src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
      title: "Infinity Pool",
      desc: "Exclusive amenity for plot owners",
    },
    {
      src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
      title: "Clubhouse",
      desc: "Modern architecture meets natural beauty",
    },
    {
      src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
      title: "Evening Walkways",
      desc: "Illuminated paths for peaceful strolls",
    },
    {
      src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
      title: "Water Features",
      desc: "Soothing fountains and reflective pools",
    },
  ];

  return (
    <section id="gallery" className="py-16 md:py-28 bg-white relative overflow-hidden">
      {/* Light theme background with subtle pattern */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80')] opacity-5 bg-cover bg-center"></div>
      
      {/* Soft gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-white/80 to-white"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-orange-500 font-semibold tracking-wider uppercase text-sm">
            Contemporary Living
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 leading-tight text-gray-900">
            Experience the Epitome of <br className="hidden md:block" />
            <span className="text-orange-500">Refinement and Grandeur</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto mt-4">
            Vulputate sapien nec sagittis aliquam malesuada bibendum arcu
            vitae elementum. Turpis egestas pretium aenean pharetra magna.
          </p>
        </motion.div>

        {/* Mobile Carousel (visible only on mobile) */}
        <div className="block md:hidden">
          {/* Main Swiper with thumbs */}
          <Swiper
            spaceBetween={10}
            thumbs={{ swiper: thumbsSwiper }}
            modules={[FreeMode, Thumbs, Autoplay, Pagination]}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            loop={true}
            className="rounded-2xl overflow-hidden shadow-xl mb-4"
          >
            {galleryImages.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="relative h-[450px] w-full">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-1">{image.title}</h3>
                    <p className="text-gray-200 text-sm">{image.desc}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Thumbnail Swiper for mobile */}
          <Swiper
            onSwiper={setThumbsSwiper}
            spaceBetween={8}
            slidesPerView={4}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Thumbs]}
            className="thumb-swiper mt-2"
          >
            {galleryImages.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="relative h-20 rounded-lg overflow-hidden cursor-pointer border-2 border-transparent transition-all duration-300">
                  <img
                    src={image.src}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 hover:bg-transparent transition-all duration-300"></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop Grid Gallery */}
        <div className="hidden md:block">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* LEFT BIG IMAGE */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-[40px] overflow-hidden shadow-2xl group"
            >
              <img
                src={galleryImages[0].src}
                alt={galleryImages[0].title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold">{galleryImages[0].title}</h3>
                <p className="text-gray-200 text-sm">{galleryImages[0].desc}</p>
              </div>
            </motion.div>

            {/* RIGHT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {/* STATS */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center p-4 bg-orange-50 rounded-2xl">
                  <h3 className="text-3xl font-bold text-orange-500">30K</h3>
                  <p className="text-gray-600 text-sm">Happy Customers</p>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-2xl">
                  <h3 className="text-3xl font-bold text-orange-500">20K</h3>
                  <p className="text-gray-600 text-sm">Homes Sold</p>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-2xl">
                  <h3 className="text-3xl font-bold text-orange-500">35+</h3>
                  <p className="text-gray-600 text-sm">Agents</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-500 mb-8 leading-relaxed">
                Vulputate sapien nec sagittis aliquam malesuada bibendum arcu
                vitae elementum. Turpis egestas pretium aenean pharetra magna.
                Experience unparalleled luxury in every corner of our meticulously
                designed community.
              </p>

              {/* SMALL GALLERY GRID */}
              <div className="grid grid-cols-4 gap-4">
                {galleryImages.slice(1, 5).map((img, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="relative h-24 rounded-xl overflow-hidden cursor-pointer shadow-lg group"
                  >
                    <img
                      src={img.src}
                      alt={img.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-white text-xs font-semibold bg-black/50 px-2 py-1 rounded-full">
                        View
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-8 bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition-all duration-300 shadow-lg hover:shadow-orange-500/30"
              >
                Explore Full Gallery
              </motion.button>
            </motion.div>
          </div>

          {/* Bottom Thumbnail Strip for Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid grid-cols-5 gap-4 mt-10"
          >
            {galleryImages.slice(0, 5).map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03, y: -3 }}
                className="relative h-32 rounded-xl overflow-hidden cursor-pointer shadow-md group"
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-2 left-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-xs font-semibold">{img.title}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Section 2: Legacy & Welcome (from page 2)
const SectionLegacy = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      id="about"
      ref={ref}
      className="py-28 bg-white relative overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Legacy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-0.5 w-12 bg-amber-500"></div>
              <span className="text-amber-700 font-semibold tracking-wider text-sm">
                PRESSANA INFRA
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              A Legacy of Trust <br />
              <span className="text-primary">Since 1993</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Welcome to Golden Grove by Pressana Infra – Coimbatore's first
              Bespoke Lifestyle Living Plots. Crafted for those who value
              exclusivity, comfort, and connection. A 15-acre premium plotted
              development in Nanjundapuram, designed to redefine luxurious
              living within city limits.
            </p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-3 bg-gray-50 px-5 py-3 rounded-full border border-gray-200">
                <Award className="w-6 h-6 text-primary" />
                <span className="font-medium">Trusted since 1993</span>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 px-5 py-3 rounded-full border border-gray-200">
                <Shield className="w-6 h-6 text-primary" />
                <span className="font-medium">RERA Approved</span>
              </div>
            </div>
          </motion.div>

          {/* Right side - Image / graphic */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                alt="Luxury plot landscape"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/30 to-transparent"></div>
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute -bottom-6 -left-6 bg-white p-5 rounded-xl shadow-lg border border-gray-200"
            >
              <p className="text-sm text-gray-500">Total Area</p>
              <p className="text-2xl font-bold text-emerald-800">15 Acres</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Section 3: Features / Bespoke Lifestyle (from page 2 lower)
const SectionFeatures = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 60 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Concierge Community",
      desc: "India's first concierge plot community.",
    },
    {
      icon: <Trees className="w-8 h-8" />,
      title: "15-Acre Greenery",
      desc: "Expansive landscaped spaces within city limits.",
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Bespoke Plots",
      desc: "Design your dream home on your terms.",
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Curated Lifestyle",
      desc: "Exclusive services for residents.",
    },
  ];

  return (
    <section ref={ref} className="py-28 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold">
            Bespoke <span className="text-primary">Lifestyle</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={item}
              whileHover={{
                y: -12,
                scale: 1.05,
              }}
              transition={{
                duration: 0.3,
              }}
              className="bg-white p-6 group rounded-2xl border border-gray-200 shadow-md hover:shadow-xl cursor-pointer"
            >
              <div className="flex flex-row gap-2 justify-between">
                <div className="w-14 h-14 bg-sky-100 text-primary rounded-xl flex items-center justify-center mb-5">
                  {feature.icon}
                </div>
                <h1 className="font-bold font-serif text-3xl text-gray-400 group-hover:text-amber-600">{`0${idx}`}</h1>
              </div>

              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>

              <p className="text-gray-500 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Section 4: Contact / CTA with location & concierge note
const SectionContact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="contact" ref={ref} className="py-28 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-amber-700 font-semibold tracking-wider text-sm uppercase mb-3 block">
              Your gateway to bespoke living
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Begin Your <br />
              <span className="text-primary">Story at Golden Grove</span>
            </h2>
            <p className="text-gray-600 text-lg mb-10">
              Whether you're building your dream home or planning your next
              investment, Golden Grove brings you the perfect balance of peace,
              prestige, and potential.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Nanjundapuram, Coimbatore</p>
                  <p className="text-gray-500">
                    15-acre premium plotted development within city limits.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">+91 98765 43210</p>
                  <p className="text-gray-500">
                    Concierge hotline – we're just a call away.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">hello@goldengrove.in</p>
                  <p className="text-gray-500">
                    Write to us for personalised consultation.
                  </p>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.03, x: 5 }}
              className="bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:bg-emerald-900 transition inline-flex items-center gap-2 group"
            >
              Schedule a site visit{" "}
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </motion.button>
          </motion.div>

          {/* Right: form / image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-50 p-8 rounded-3xl border border-gray-200 shadow-xl"
          >
            <img
              src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
              alt="Luxury plot"
              className="rounded-xl mb-6 w-full h-56 object-cover"
            />
            <h3 className="text-2xl font-bold mb-4">Get in touch</h3>
            <p className="text-gray-500 mb-6">
              Our concierge team will reach out within 24 hours.
            </p>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your name"
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <input
                type="email"
                placeholder="Email address"
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-emerald-900 transition"
              >
                Submit
              </motion.button>
            </form>
            <p className="text-xs text-gray-400 mt-4 text-center">
              *India's first concierge plot community
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default App;
