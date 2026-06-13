"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, DoorOpen, Waves, Dumbbell, Smartphone, Quote, Globe, Share2, Building2 } from "lucide-react";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <>
      {/* Top Navigation Bar */}
      <nav
        className={`fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-16 transition-all duration-500 ease-in-out border-b shadow-sm ${
          isScrolled
            ? "py-4 bg-white/95 backdrop-blur-lg border-outline-variant/30 text-obsidian"
            : "py-6 bg-transparent border-transparent text-white"
        }`}
      >
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <Building2 className={`w-8 h-8 transition-colors ${isScrolled ? "text-obsidian" : "text-white"}`} />
          <div className="font-headline-md text-2xl tracking-tight font-bold">
            Aurelia Estates
          </div>
        </Link>
        <div className="hidden md:flex gap-12 items-center">
          <button
            onClick={() => scrollToSection('featured')}
            className={`font-body-md text-sm uppercase tracking-widest font-semibold transition-colors duration-300 ${isScrolled ? "text-obsidian hover:text-champagne" : "text-white/90 hover:text-white"}`}
          >
            Collections
          </button>
          <button
            onClick={() => scrollToSection('amenities')}
            className={`font-body-md text-sm uppercase tracking-widest font-semibold transition-colors duration-300 ${isScrolled ? "text-on-surface-variant hover:text-champagne" : "text-white/70 hover:text-white"}`}
          >
            Lifestyle
          </button>
          <button
            onClick={() => scrollToSection('testimonials')}
            className={`font-body-md text-sm uppercase tracking-widest font-semibold transition-colors duration-300 ${isScrolled ? "text-on-surface-variant hover:text-champagne" : "text-white/70 hover:text-white"}`}
          >
            Stories
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className={`font-body-md text-sm uppercase tracking-widest font-semibold transition-colors duration-300 ${isScrolled ? "text-on-surface-variant hover:text-champagne" : "text-white/70 hover:text-white"}`}
          >
            Contact
          </button>
        </div>
        <button 
          onClick={() => scrollToSection('contact')}
          className={`px-8 py-3 rounded-sm font-label-md uppercase tracking-widest transition-all duration-300 shadow-sm ${
            isScrolled 
              ? "bg-obsidian text-white hover:bg-champagne hover:text-obsidian" 
              : "bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-obsidian border border-white/30"
          }`}
        >
          Schedule Tour
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-obsidian">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "linear" }}
            alt="Luxury Modern Villa"
            className="w-full h-full object-cover"
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop"
          />
          {/* Enhanced gradient for better text legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-obsidian/30 to-obsidian/80"></div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="relative z-10 text-center max-w-5xl px-6 md:px-12 mt-20"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-champagne font-label-md uppercase tracking-[0.3em] mb-6 block"
          >
            Welcome to the Pinnacle
          </motion.span>
          <h1 className="font-display-lg text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-tight drop-shadow-lg">
            Exceptional Living <br />
            <span className="text-white/90 italic font-light">Begins Here</span>
          </h1>
          
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-wrap justify-center gap-12 md:gap-32 mt-20 pt-12 border-t border-white/20"
          >
            <motion.div variants={fadeIn} className="text-center">
              <p className="font-display-lg text-4xl text-white drop-shadow-md">340+</p>
              <p className="font-label-md text-champagne mt-2 uppercase tracking-widest text-xs">Projects</p>
            </motion.div>
            <motion.div variants={fadeIn} className="text-center">
              <p className="font-display-lg text-4xl text-white drop-shadow-md">24</p>
              <p className="font-label-md text-champagne mt-2 uppercase tracking-widest text-xs">Awards</p>
            </motion.div>
            <motion.div variants={fadeIn} className="text-center">
              <p className="font-display-lg text-4xl text-white drop-shadow-md">12</p>
              <p className="font-label-md text-champagne mt-2 uppercase tracking-widest text-xs">Locations</p>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.button 
          onClick={() => scrollToSection('featured')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group"
        >
          <span className="text-white/60 text-xs tracking-widest uppercase font-semibold group-hover:text-white transition-colors">Scroll</span>
          <ArrowDown className="text-white w-6 h-6 animate-bounce opacity-80 group-hover:opacity-100" />
        </motion.button>
      </section>

      {/* Featured Properties */}
      <section id="featured" className="py-24 md:py-32 px-6 md:px-16 bg-surface max-w-[1800px] mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
        >
          <div>
            <span className="text-champagne font-label-md uppercase tracking-[0.2em] mb-4 block font-semibold">
              Curated Selection
            </span>
            <h2 className="font-headline-lg text-obsidian text-4xl md:text-5xl">Featured Properties</h2>
          </div>
          <Link
            href="#"
            className="font-label-md text-obsidian border-b border-obsidian pb-1 hover:text-champagne hover:border-champagne transition-colors tracking-widest font-semibold uppercase"
          >
            View All Collections
          </Link>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Property Card 1 */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeIn}
            className="group cursor-pointer flex flex-col"
          >
            <div className="overflow-hidden mb-6 relative rounded-sm shadow-sm">
              <img
                alt="The Obsidian Pavilion"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover transition-transform duration-1000 group-hover:scale-105"
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop"
              />
              <div className="absolute inset-0 bg-obsidian/10 group-hover:bg-transparent transition-colors duration-500"></div>
              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm text-obsidian px-4 py-2 font-label-md text-xs uppercase tracking-widest rounded-sm font-semibold shadow-lg">
                Exclusive
              </div>
            </div>
            <div className="space-y-3 flex-grow flex flex-col justify-between">
              <div>
                <p className="font-label-md text-champagne uppercase tracking-widest text-xs font-semibold mb-2">Beverly Hills, CA</p>
                <h3 className="font-headline-md text-obsidian text-3xl group-hover:text-champagne transition-colors">The Obsidian Pavilion</h3>
              </div>
              <div className="flex justify-between items-center pt-6 border-t border-outline-variant/40 mt-6">
                <div className="flex gap-4 font-label-md text-on-surface-variant text-xs font-medium tracking-wider">
                  <span>5 BEDS</span>
                  <span className="text-outline-variant">•</span>
                  <span>6 BATHS</span>
                </div>
                <p className="font-body-lg text-obsidian font-semibold">$12,500,000</p>
              </div>
            </div>
          </motion.div>

          {/* Property Card 2 */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeIn}
            className="group cursor-pointer flex flex-col"
          >
            <div className="overflow-hidden mb-6 relative rounded-sm shadow-sm">
              <img
                alt="Azure Horizon Estate"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover transition-transform duration-1000 group-hover:scale-105"
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
              />
              <div className="absolute inset-0 bg-obsidian/10 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
            <div className="space-y-3 flex-grow flex flex-col justify-between">
              <div>
                <p className="font-label-md text-champagne uppercase tracking-widest text-xs font-semibold mb-2">Malibu, CA</p>
                <h3 className="font-headline-md text-obsidian text-3xl group-hover:text-champagne transition-colors">Azure Horizon Estate</h3>
              </div>
              <div className="flex justify-between items-center pt-6 border-t border-outline-variant/40 mt-6">
                <div className="flex gap-4 font-label-md text-on-surface-variant text-xs font-medium tracking-wider">
                  <span>4 BEDS</span>
                  <span className="text-outline-variant">•</span>
                  <span>5 BATHS</span>
                </div>
                <p className="font-body-lg text-obsidian font-semibold">$8,900,000</p>
              </div>
            </div>
          </motion.div>

          {/* Property Card 3 */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeIn}
            className="group cursor-pointer flex flex-col"
          >
            <div className="overflow-hidden mb-6 relative rounded-sm shadow-sm">
              <img
                alt="The Silver Leaf Retreat"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover transition-transform duration-1000 group-hover:scale-105"
                src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop"
              />
              <div className="absolute inset-0 bg-obsidian/10 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
            <div className="space-y-3 flex-grow flex flex-col justify-between">
              <div>
                <p className="font-label-md text-champagne uppercase tracking-widest text-xs font-semibold mb-2">Aspen, CO</p>
                <h3 className="font-headline-md text-obsidian text-3xl group-hover:text-champagne transition-colors">The Silver Leaf Retreat</h3>
              </div>
              <div className="flex justify-between items-center pt-6 border-t border-outline-variant/40 mt-6">
                <div className="flex gap-4 font-label-md text-on-surface-variant text-xs font-medium tracking-wider">
                  <span>6 BEDS</span>
                  <span className="text-outline-variant">•</span>
                  <span>7 BATHS</span>
                </div>
                <p className="font-body-lg text-obsidian font-semibold">$15,200,000</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="py-24 md:py-32 bg-surface-container relative overflow-hidden">
        <div className="px-6 md:px-16 max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative order-2 lg:order-1"
          >
            <div className="aspect-[4/3] lg:aspect-square relative z-10 rounded-sm overflow-hidden shadow-2xl">
              <img
                alt="Luxury Amenities"
                loading="lazy"
                className="w-full h-full object-cover"
                src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop"
              />
            </div>
            {/* Decorative background elements */}
            <div className="absolute -top-8 -left-8 w-2/3 h-2/3 bg-champagne/20 -z-0 rounded-sm"></div>
            <div className="absolute -bottom-8 -right-8 w-1/2 h-1/2 bg-obsidian/5 -z-0 rounded-sm border border-obsidian/10"></div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-1 lg:order-2"
          >
            <span className="text-champagne font-label-md uppercase tracking-[0.2em] mb-4 block font-semibold">
              Lifestyle &amp; Comfort
            </span>
            <h2 className="font-headline-lg text-obsidian text-4xl md:text-5xl mb-6">Unrivaled Excellence</h2>
            <p className="font-body-lg text-on-surface-variant mb-12 max-w-xl text-lg">
              Every Aurelia estate is more than just a home; it is a meticulously crafted sanctuary designed to elevate every aspect of modern existence. We prioritize your peace, privacy, and pleasure.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="flex items-start gap-5 group">
                <div className="p-3 bg-white shadow-sm rounded-full text-obsidian group-hover:text-white group-hover:bg-champagne transition-colors duration-300">
                  <DoorOpen className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-headline-md text-obsidian text-xl mb-2">Private Clubhouse</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    Exclusive lounge areas and curated social spaces designed for refined gatherings.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5 group">
                <div className="p-3 bg-white shadow-sm rounded-full text-obsidian group-hover:text-white group-hover:bg-champagne transition-colors duration-300">
                  <Waves className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-headline-md text-obsidian text-xl mb-2">Infinity Pool</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    Heated Olympic-sized pools with panoramic sunset views across the horizon.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5 group">
                <div className="p-3 bg-white shadow-sm rounded-full text-obsidian group-hover:text-white group-hover:bg-champagne transition-colors duration-300">
                  <Dumbbell className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-headline-md text-obsidian text-xl mb-2">Fitness Center</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    State-of-the-art equipment paired with personalized wellness and spa programs.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-5 group">
                <div className="p-3 bg-white shadow-sm rounded-full text-obsidian group-hover:text-white group-hover:bg-champagne transition-colors duration-300">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-headline-md text-obsidian text-xl mb-2">Smart Home</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    Fully automated, invisible technology integrating climate, security, and lighting.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 md:py-32 px-6 md:px-16 bg-surface overflow-hidden">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center mb-20 max-w-3xl mx-auto"
        >
          <span className="text-champagne font-label-md uppercase tracking-[0.2em] mb-4 block font-semibold">
            Refined Perspectives
          </span>
          <h2 className="font-headline-lg text-obsidian text-4xl md:text-5xl">Resident Stories</h2>
          <p className="mt-6 text-on-surface-variant text-lg">Don't just take our word for it. Hear from the individuals who have already discovered their sanctuary.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-[1600px] mx-auto">
          {/* Testimonial 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="p-10 md:p-14 bg-white border border-outline-variant/30 flex flex-col justify-between hover:shadow-xl hover:-translate-y-2 transition-all duration-500 rounded-sm"
          >
            <Quote className="text-champagne w-12 h-12 mb-8 opacity-50" />
            <p className="font-headline-md text-obsidian text-2xl italic leading-relaxed mb-12">
              &quot;The attention to architectural detail in our Malibu home is simply staggering. Aurelia Estates didn&apos;t just sell us a property; they curated a masterpiece of living space.&quot;
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center font-headline-md text-obsidian font-bold">A</div>
              <div>
                <p className="font-label-md text-obsidian uppercase tracking-wider font-bold">Alexander Thorne</p>
                <p className="text-xs text-on-surface-variant uppercase mt-1">Creative Director, London</p>
              </div>
            </div>
          </motion.div>

          {/* Testimonial 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-10 md:p-14 bg-obsidian text-white flex flex-col justify-between shadow-2xl hover:-translate-y-2 transition-all duration-500 rounded-sm relative overflow-hidden"
          >
            {/* Subtle background element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-champagne/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
            
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <Quote className="text-champagne w-12 h-12 mb-8 opacity-80" />
                <p className="font-headline-md text-white text-2xl italic leading-relaxed mb-12">
                  &quot;Security and privacy were our primary concerns. Aurelia delivered a fortress disguised as a sanctuary. Their advisors are truly in a class of their own.&quot;
                </p>
              </div>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 bg-champagne text-obsidian rounded-full flex items-center justify-center font-headline-md font-bold">S</div>
                <div>
                  <p className="font-label-md text-champagne uppercase tracking-wider font-bold">Sofia Rodriguez</p>
                  <p className="text-xs text-white/60 uppercase mt-1">Venture Capitalist, Geneva</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Testimonial 3 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-10 md:p-14 bg-white border border-outline-variant/30 flex flex-col justify-between hover:shadow-xl hover:-translate-y-2 transition-all duration-500 rounded-sm"
          >
            <Quote className="text-champagne w-12 h-12 mb-8 opacity-50" />
            <p className="font-headline-md text-obsidian text-2xl italic leading-relaxed mb-12">
              &quot;Every morning waking up in the Aspen retreat feels like living within a gallery. The way they handle light and space is transformative to one&apos;s well-being.&quot;
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center font-headline-md text-obsidian font-bold">J</div>
              <div>
                <p className="font-label-md text-obsidian uppercase tracking-wider font-bold">Dr. Julian Vance</p>
                <p className="text-xs text-on-surface-variant uppercase mt-1">Philanthropist, Tokyo</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action / Newsletter */}
      <section id="contact" className="py-32 relative">
        <div className="absolute inset-0 z-0 bg-obsidian">
          <img
            alt="Minimalist Architecture Background"
            loading="lazy"
            className="w-full h-full object-cover opacity-25 mix-blend-luminosity"
            src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2053&auto=format&fit=crop"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent"></div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 px-6 md:px-16 text-center max-w-4xl mx-auto"
        >
          <span className="text-champagne font-label-md uppercase tracking-[0.2em] mb-4 block font-semibold">
            Take the Next Step
          </span>
          <h2 className="font-display-lg text-5xl md:text-6xl text-white mb-8 leading-tight">Join the Inner Circle</h2>
          <p className="font-body-lg text-white/80 mb-12 max-w-2xl mx-auto text-lg">
            Receive exclusive early access to off-market luxury listings, private tour invitations, and our quarterly architectural journal.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-0 max-w-2xl mx-auto rounded-sm overflow-hidden shadow-2xl" onSubmit={(e) => e.preventDefault()}>
            <input
              className="flex-grow bg-white/10 backdrop-blur-md text-white placeholder-white/50 border-none p-6 focus:ring-0 focus:outline-none transition-all font-body-lg"
              placeholder="Enter your email address"
              type="email"
              required
            />
            <button
              className="bg-champagne text-obsidian px-10 py-6 font-label-md uppercase tracking-[0.2em] font-bold hover:bg-white transition-colors duration-300 whitespace-nowrap"
              type="submit"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="w-full px-6 md:px-16 py-20 lg:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 border-t border-outline-variant/20 bg-obsidian text-white">
        <div className="space-y-6 lg:col-span-2 pr-8">
          <Link href="/" className="flex items-center gap-2 text-white hover:text-champagne transition-colors">
            <Building2 className="w-8 h-8" />
            <span className="font-headline-md text-2xl tracking-tight font-bold">Aurelia Estates</span>
          </Link>
          <p className="font-body-md text-white/60 max-w-sm leading-relaxed">
            Redefining the standards of architectural luxury and bespoke living experiences for the world's most discerning clientele.
          </p>
        </div>
        
        <div className="space-y-6">
          <h5 className="font-label-md text-white uppercase tracking-widest font-semibold">Navigation</h5>
          <ul className="space-y-4">
            <li>
              <button onClick={() => scrollToSection('featured')} className="text-white/60 hover:text-champagne transition-colors">
                Collections
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('amenities')} className="text-white/60 hover:text-champagne transition-colors">
                Lifestyle
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('testimonials')} className="text-white/60 hover:text-champagne transition-colors">
                Stories
              </button>
            </li>
            <li>
              <Link href="#" className="text-white/60 hover:text-champagne transition-colors">
                Journal
              </Link>
            </li>
          </ul>
        </div>
        
        <div className="space-y-6">
          <h5 className="font-label-md text-white uppercase tracking-widest font-semibold">Legal</h5>
          <ul className="space-y-4">
            <li>
              <Link href="#" className="text-white/60 hover:text-champagne transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="#" className="text-white/60 hover:text-champagne transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="#" className="text-white/60 hover:text-champagne transition-colors">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
        
        <div className="space-y-6">
          <h5 className="font-label-md text-white uppercase tracking-widest font-semibold">Connect</h5>
          <ul className="space-y-4">
            <li>
              <Link href="#" className="text-white/60 hover:text-champagne transition-colors flex items-center gap-2">
                Instagram
              </Link>
            </li>
            <li>
              <Link href="#" className="text-white/60 hover:text-champagne transition-colors flex items-center gap-2">
                LinkedIn
              </Link>
            </li>
            <li>
              <button onClick={() => scrollToSection('contact')} className="text-white/60 hover:text-champagne transition-colors flex items-center gap-2">
                Contact
              </button>
            </li>
          </ul>
        </div>
        
        <div className="col-span-1 md:col-span-2 lg:col-span-5 pt-8 mt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-body-md text-white/50 text-sm">
            © {new Date().getFullYear()} Aurelia Estates. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Globe className="text-white/50 cursor-pointer hover:text-champagne transition-colors w-5 h-5" />
            <Share2 className="text-white/50 cursor-pointer hover:text-champagne transition-colors w-5 h-5" />
          </div>
        </div>
      </footer>
    </>
  );
}
