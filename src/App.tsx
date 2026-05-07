/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  Scissors, 
  Wind, 
  Waves, 
  Palette, 
  Sparkles, 
  User, 
  Heart, 
  Briefcase, 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Instagram, 
  Facebook, 
  Twitter,
  ChevronRight,
  Menu,
  X,
  Star,
  ArrowUpRight,
  ChevronDown
} from 'lucide-react';
import { SERVICES, TESTIMONIALS, PRICING_TIERS, TEAM } from './constants';
import { Service, PricingTier, TeamMember, Testimonial } from './types';

// Icons mapping for services
const IconMap: { [key: string]: any } = {
  Scissors, Wind, Waves, Palette, Sparkles, User, Heart, Briefcase
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="relative overflow-x-hidden selection:bg-gold-500/30">
      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gold-500 z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Background Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[1] bg-texture" />

      {/* Sticky Navbar */}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'bg-black/90 backdrop-blur-xl py-4 shadow-2xl shadow-black/50' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col cursor-pointer"
            onClick={() => scrollTo('home')}
          >
            <span className="text-2xl lg:text-3xl font-serif font-black tracking-tighter text-white">
              SANRIX<span className="text-gold-500">SALON</span>
            </span>
            <span className="text-[10px] tracking-[0.3em] font-display uppercase opacity-60">Est. 2012 • Luxury Beauty</span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {['Services', 'About', 'Gallery', 'Pricing', 'Testimonials', 'Contact'].map((item, i) => (
              <motion.button
                key={item}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-xs uppercase tracking-widest font-semibold hover:text-gold-500 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold-500 transition-all duration-300 group-hover:w-full" />
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollTo('contact')}
              className="luxury-button"
            >
              Book Now
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-2xl lg:hidden flex flex-col items-center justify-center gap-8"
          >
            {['Services', 'About', 'Gallery', 'Pricing', 'Testimonials', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-2xl font-serif tracking-widest hover:text-gold-500 transition-colors"
              >
                {item}
              </button>
            ))}
            <button className="luxury-button mt-4">Book Appointment</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-[#0a0a0a] z-10" />
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover"
            alt="Salon Background"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="inline-block text-xs lg:text-sm tracking-[0.4em] uppercase font-display bg-gold-500/10 text-gold-400 border border-gold-500/20 px-6 py-2 rounded-full mb-8">
              Experience True Luxury
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[1.1]">
              Transform Your Style with <span className="text-gradient-gold">Sanrix Salon</span>
            </h1>
            <p className="text-lg lg:text-xl text-white/70 mb-12 font-light max-w-2xl mx-auto leading-relaxed">
              Exquisite hair styling, master aesthetics, and premium beauty rituals tailored for those who demand the absolute best.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="luxury-button w-full sm:w-auto text-sm py-4 px-10">
                Book Appointment
              </button>
              <button className="luxury-button-outline w-full sm:w-auto text-sm py-4 px-10 flex items-center justify-center gap-2">
                <Phone size={16} /> Call Now
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <ChevronDown className="text-gold-500/50" />
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-[#0d0d0d] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-gold-500 text-sm tracking-[0.3em] uppercase font-bold"
              >
                Our Signature Rituals
              </motion.span>
              <h2 className="text-4xl md:text-6xl font-black mt-4">Bespoke Services</h2>
            </div>
            <p className="max-w-sm text-white/50 text-sm leading-relaxed">
              Discover a gallery of transformation curated by world-class stylists using the finest products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, i) => {
              const Icon = IconMap[service.icon];
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-gold-900 to-gold-500 rounded-2xl blur opacity-0 group-hover:opacity-10 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative glass h-full overflow-hidden p-8 flex flex-col">
                    <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-500 mb-6 group-hover:bg-gold-500 group-hover:text-black transition-all duration-500">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-4">{service.name}</h3>
                    <p className="text-sm text-white/50 mb-6 flex-grow">{service.description}</p>
                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                      <span className="text-gold-500 font-bold">{service.price}</span>
                      <button className="text-white/40 hover:text-gold-500 transition-colors">
                        <ArrowUpRight size={20} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Us section */}
      <section id="about" className="py-24 relative bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="relative z-10 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-black/50"
            >
              <img 
                src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=1000" 
                className="w-full h-full object-cover"
                alt="Master Stylist"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-gold-500/10 rounded-full blur-3xl z-0" />
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="absolute -bottom-12 -right-6 lg:-right-12 glass p-8 rounded-2xl z-20 max-w-[240px]"
            >
              <p className="text-4xl font-serif font-black text-gold-500 mb-2">12+</p>
              <p className="text-xs uppercase tracking-[0.2em] font-display opacity-60">Years of Luxury Craftsmanship</p>
            </motion.div>
          </div>

          <div>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-gold-500 text-sm tracking-[0.3em] uppercase font-bold"
            >
              Our Story
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-black mt-4 mb-8">Where Beauty Meets Perfection</h2>
            <div className="space-y-6 text-white/60 leading-relaxed font-light text-lg">
              <p>Founded with a vision to redefine beauty standards in New Delhi, Sanrix Salon has spent over a decade perfecting the art of luxury aesthetics.</p>
              <p>We believe that every client is unique, deserving a personalized approach that enhances their natural elegance while providing an escape into absolute tranquility.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <h4 className="text-gold-400 font-serif text-2xl mb-2 italic">Expert Artists</h4>
                <p className="text-xs text-white/40 uppercase tracking-widest font-display">Certified Specialists</p>
              </div>
              <div>
                <h4 className="text-gold-400 font-serif text-2xl mb-2 italic">Global Brands</h4>
                <p className="text-xs text-white/40 uppercase tracking-widest font-display">Premium Products</p>
              </div>
            </div>

            <button className="luxury-button mt-12 bg-transparent text-gold-500 border border-gold-500 hover:bg-gold-500 hover:text-black">
              Meet Our Team
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold-500 text-sm tracking-[0.3em] uppercase font-bold"
          >
            Exclusive Tiers
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 mb-16">The Membership Experience</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRICING_TIERS.map((tier, i) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`relative glass p-10 rounded-2xl flex flex-col ${tier.recommended ? 'ring-2 ring-gold-500/50 scale-105 z-10' : ''}`}
              >
                {tier.recommended && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold-500 text-black px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-black mb-2">{tier.name}</h3>
                <div className="flex items-end justify-center gap-1 mb-8">
                  <span className="text-4xl font-serif font-black text-gold-500">{tier.price}</span>
                  <span className="text-sm text-white/30 pb-1">/ session</span>
                </div>
                <ul className="space-y-4 mb-10 text-left flex-grow">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-white/70">
                      <Sparkles size={14} className="text-gold-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 rounded-lg font-bold tracking-widest text-xs uppercase transition-all ${tier.recommended ? 'bg-gold-500 text-black hover:bg-gold-400 shadow-lg shadow-gold-500/20' : 'border border-white/20 hover:border-gold-500 hover:text-gold-500'}`}>
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-gold-500 text-sm tracking-[0.3em] uppercase font-bold"
            >
              Creative Portfolios
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-black mt-4 mb-4">Gallery of Transitions</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[300px]">
            {[
              { src: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f', span: 'col-span-2 row-span-2' },
              { src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1', span: 'col-span-1 row-span-1' },
              { src: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f', span: 'col-span-1 row-span-2' },
              { src: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9', span: 'col-span-1 row-span-1' },
              { src: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486', span: 'col-span-2 row-span-1' }
            ].map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className={`overflow-hidden rounded-xl border border-white/5 relative group cursor-pointer ${img.span}`}
              >
                <img 
                  src={`${img.src}?auto=format&fit=crop&q=80&w=800`} 
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:rotate-2"
                  alt={`Gallery ${i}`}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gold-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                  <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <p className="text-xs tracking-[0.3em] uppercase font-bold text-white mb-2">View Ritual</p>
                    <div className="w-8 h-[1px] bg-white mx-auto" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-[#0d0d0d] overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <Stars />
            <h2 className="text-4xl md:text-5xl font-black mt-6">Voices of Elegance</h2>
          </div>

          <div className="flex overflow-hidden relative">
            <motion.div 
              animate={{ x: [0, -1000] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="flex gap-8 whitespace-nowrap py-10"
            >
              {[...TESTIMONIALS, ...TESTIMONIALS].map((testi, i) => (
                <div key={i} className="inline-block w-[400px] glass p-8 rounded-2xl whitespace-normal shrink-0">
                  <div className="flex items-center gap-4 mb-6">
                    <img 
                      src={testi.avatar} 
                      className="w-12 h-12 rounded-full border-2 border-gold-500/30" 
                      alt={testi.name}
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-white tracking-widest text-sm uppercase">{testi.name}</h4>
                      <p className="text-[10px] text-gold-500 font-display uppercase tracking-widest">{testi.role}</p>
                    </div>
                  </div>
                  <p className="italic text-white/50 text-sm leading-relaxed">&ldquo;{testi.content}&rdquo;</p>
                  <div className="mt-6 flex text-gold-500 gap-1">
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-[#0a0a0a] relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-gold-500 text-sm tracking-[0.3em] uppercase font-bold"
            >
              Connect with us
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-black mt-4 mb-8">Ready for Beauty?</h2>
            
            <div className="space-y-8 mt-12">
              <ContactInfo icon={<MapPin className="text-gold-500" />} label="Our Sanctuary" text="Shop No 2, Jwala Heri Main Rd, Paschim Vihar, New Delhi" />
              <ContactInfo icon={<Phone className="text-gold-500" />} label="Speak to a Stylist" text="+91 9911831623" />
              <ContactInfo icon={<Clock className="text-gold-500" />} label="Consultation Hours" text="Mon - Sun: 10:00 AM - 08:30 PM" />
            </div>

            <div className="mt-12 h-64 rounded-2xl overflow-hidden glass p-1">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.865588320074!2d77.103!3d28.67!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQwJzEyLjAiTiA3N8KwMDYnMTAuOCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                className="w-full h-full grayscale invert opacity-50 contrast-125"
                frameBorder="0" 
                allowFullScreen={true}
                loading="lazy"
              />
            </div>
          </div>

          <div className="glass p-10 rounded-2xl">
            <h3 className="text-2xl font-serif font-black mb-8 text-gradient-gold">Reserve Your Session</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputGroup label="Full Name" type="text" placeholder="John Doe" />
                <InputGroup label="Mobile Number" type="tel" placeholder="+91 98765 43210" />
              </div>
              <InputGroup label="Preferred Service" type="select" options={SERVICES.map(s => s.name)} />
              <div>
                <label className="block text-[10px] uppercase font-display tracking-[0.2em] text-white/50 mb-2">Message (Optional)</label>
                <textarea 
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-gold-500 transition-all h-32"
                  placeholder="Any specific styling requirements?"
                />
              </div>
              <button className="luxury-button w-full mt-4">Send Booking Request</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-black border-t border-white/5 text-white/60">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="md:col-span-2">
            <span className="text-2xl font-serif font-black tracking-tighter text-white mb-6 block">
              SANRIX<span className="text-gold-500">SALON</span>
            </span>
            <p className="max-w-md font-light text-sm leading-relaxed mb-10">
              Defining luxury and style since 2012. Our mission is to provide an unparalleled salon experience that leaves you feeling confident, radiant, and renewed.
            </p>
            <div className="flex gap-4">
              <SocialLink icon={<Instagram size={20} />} />
              <SocialLink icon={<Facebook size={20} />} />
              <SocialLink icon={<Twitter size={20} />} />
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-[0.3em] uppercase text-xs mb-8">Navigation</h4>
            <ul className="space-y-4 text-sm font-light">
              {['Home', 'Services', 'About', 'Pricing', 'Gallery'].map(link => (
                <li key={link}><button onClick={() => scrollTo(link.toLowerCase())} className="hover:text-gold-500 transition-colors uppercase tracking-widest text-[10px]">{link}</button></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-[0.3em] uppercase text-xs mb-8">Legal</h4>
            <ul className="space-y-4 text-sm font-light">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'].map(link => (
                <li key={link}><a href="#" className="hover:text-gold-500 transition-colors uppercase tracking-widest text-[10px]">{link}</a></li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.2em]">© 2026 Sanrix Salon. All Rights Reserved.</p>
          <div className="flex items-center gap-1">
             <span className="text-[10px] uppercase tracking-[0.2em] opacity-40">Crafted with</span>
             <Heart size={10} className="text-gold-500" />
             <span className="text-[10px] uppercase tracking-[0.2em] opacity-40">in New Delhi</span>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4">
        <motion.a 
          href="https://wa.me/919911831623"
          target="_blank"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl shadow-green-500/20"
        >
          <MessageCircle size={28} />
        </motion.a>
        <motion.a 
          href="tel:+919911831623"
          whileHover={{ scale: 1.1, rotate: -5 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-gold-500 text-black rounded-full flex items-center justify-center shadow-xl shadow-gold-500/20"
        >
          <Phone size={24} />
        </motion.a>
      </div>
    </div>
  );
}

// Sub-components
function ContactInfo({ icon, label, text }: { icon: any, label: string, text: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 glass rounded-lg flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-[0.2em] font-display text-white/40 mb-1">{label}</p>
        <p className="text-white text-sm lg:text-base font-light">{text}</p>
      </div>
    </div>
  );
}

function InputGroup({ label, type, placeholder, options }: { label: string, type: string, placeholder?: string, options?: string[] }) {
  return (
    <div>
      <label className="block text-[10px] uppercase font-display tracking-[0.2em] text-white/50 mb-2">{label}</label>
      {type === 'select' ? (
        <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-all appearance-none cursor-pointer">
          {options?.map(opt => <option key={opt} className="bg-[#0a0a0a]">{opt}</option>)}
        </select>
      ) : (
        <input 
          type={type} 
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-gold-500 transition-all"
          placeholder={placeholder}
        />
      )}
    </div>
  );
}

function SocialLink({ icon }: { icon: any }) {
  return (
    <button className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/60 hover:text-gold-500 hover:border-gold-500 transition-all">
      {icon}
    </button>
  );
}

function Stars() {
  return (
    <div className="flex justify-center gap-1 text-gold-500">
      {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
    </div>
  );
}

