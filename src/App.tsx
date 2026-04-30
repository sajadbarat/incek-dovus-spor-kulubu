import { AnimatePresence, motion } from 'motion/react';
import { Phone, Instagram, MapPin, MessageSquare, Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

// Assets
import heroDesktop from '@/assets/desktop.hero.png';
import heroMobile from '@/assets/hero.mible.png';
import s1 from '@/assets/s.1.png';
import s2 from '@/assets/2.2.png';
import g1 from '@/assets/g1.png';
import g2 from '@/assets/g2.png';
import g3 from '@/assets/g3.png';
import g4 from '@/assets/g4.png';
import g5 from '@/assets/g5.png';

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

const WHATSAPP_LINK = "https://wa.me/905423608544?text=Merhaba,%20İncek%20Dövüş%20Spor%20Kulübü%20hakkında%20bilgi%20almak%20istiyorum.";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState<null | typeof services[0]>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    if (window.instgrm) {
      window.instgrm.Embeds.process();
    }

    if (selectedService || selectedImageIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.style.overflow = 'unset';
    };
  }, [selectedService, selectedImageIndex]);

  const navLinks = [
    { name: 'Dersler', href: '#services' },
    { name: 'Hakkımızda', href: '#about' },
    { name: 'Gönderiler', href: '#posts' },
    { name: 'Galeri', href: '#gallery' },
    { name: 'İletişim', href: '#contact' },
  ];

  const instagramPosts = [
    "https://www.instagram.com/reel/CmE3PSsKtN3/",
    "https://www.instagram.com/reel/CejS8aMqr3D/",
    "https://www.instagram.com/reel/C3fUQYgq2nA/"
  ];

  const galleryImages = [
    { src: g1, span: 'md:col-span-2 md:row-span-2' },
    { src: g2, span: '' },
    { src: g3, span: 'md:row-span-2' },
    { src: g4, span: '' },
    { src: g5, span: 'md:col-span-2' },
  ];

  const nextImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  const services = [
    { 
      title: 'KİCKBOX', 
      desc: 'Hız, güç ve teknik becerileri birleştiren dinamik kardiyo odaklı dövüş sanatı.',
      fullDesc: 'Kickbox, el ve ayak tekniklerinin harmanlandığı, hem fiziksel hem de zihinsel disiplin gerektiren modern bir savunma sanatıdır. Antrenmanlarımızda sadece teknik vuruşları değil, aynı zamanda yüksek tempolu kardiyo ile dayanıklılığınızı zirveye taşıyoruz.',
      benefits: ['Yüksek kalori yakımı ve formda kalma', 'El-göz koordinasyonu ve hız', 'Öz güven ve zihinsel disiplin', 'Pratik savunma teknikleri'],
      img: s1
    },
    { 
      title: 'MUAYTHAI', 
      desc: 'Tayland\'ın geleneksel 8 organ sanatı. Diz, dirsek, yumruk ve tekme teknikleri.',
      fullDesc: 'Geleneksel Tayland boksu olarak bilinen Muay Thai, vücudun sekiz bölgesini (yumruklar, dirsekler, dizler ve kaval kemikleri) birer silah gibi kullanmayı öğretir. Sertliği, dayanıklılığı ve profesyonel dövüş stratejilerini temel alır.',
      benefits: ['Üst düzey yakın dövüş becerisi', 'Gövde (core) bölgesi güçlenmesi', 'Zihinsel sertlik ve dayanıklılık', 'Profesyonel teknik ve strateji'],
      img: s2
    },
    { 
      title: 'TAEKWONDO', 
      desc: 'Çocuk ve yetişkinler için öz güvende artış, esneklik ve disiplin odaklı dövüş sanatı.',
      fullDesc: 'Taekwondo, hiyerarşi ve saygı çerçevesinde şekillenen olimpik bir spordur. Çocuklarda karakter gelişimi ve odaklanmayı artırırken, yetişkinlerde üst düzey esneklik ve estetik tekniklerin kazanılmasını sağlar.',
      benefits: ['Çocuklar için dsiplin ve öz saygı', 'Maksimum esneklik ve denge', 'Olimpik standartlarda teknik eğitim', 'Hızlı ve etkili tekme kombinasyonları'],
      img: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2578&auto=format&fit=crop'
    },
    { 
      title: 'FITNESS', 
      desc: 'Modern ekipmanlar ile kas gelişimi ve genel kondisyon artırıcı programlar.',
      fullDesc: 'Dövüş sporlarının yanında vücudunuzun gücünü destekleyecek ağırlık antrenmanları ve fonksiyonel egzersizler sunuyoruz. Kulübümüzdeki modern istasyonlar ile hedefinize uygun özel çalışma programları uygulayabilirsiniz.',
      benefits: ['Kas kütlesi ve kuvvet artışı', 'Postür (duruş) düzeltme', 'Metabolizma hızlandırma', 'Dövüş sporları için yardımcı güç antrenmanları'],
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2670&auto=format&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-primary-matte overflow-x-hidden selection:bg-accent-strong selection:text-black">
      {/* Gallery Lightbox */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImageIndex(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-accent-strong transition-colors z-[120]"
              onClick={() => setSelectedImageIndex(null)}
            >
              <X className="w-10 h-10" />
            </button>

            <button 
              className="absolute left-4 md:left-10 text-white hover:text-accent-strong transition-colors z-[120]"
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
            >
              <ChevronLeft className="w-12 h-12" />
            </button>

            <button 
              className="absolute right-4 md:right-10 text-white hover:text-accent-strong transition-colors z-[120]"
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
            >
              <ChevronRight className="w-12 h-12" />
            </button>

            <motion.div 
              key={selectedImageIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="max-w-5xl max-h-[85vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={galleryImages[selectedImageIndex].src} 
                className="w-full h-full object-contain shadow-2xl"
                alt="Gallery full view"
              />
              <div className="absolute bottom-[-40px] left-0 right-0 text-center text-white/50 text-xs tracking-widest uppercase font-mono">
                GÖRSEL {selectedImageIndex + 1} / {galleryImages.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Service Detail Modal/Overlay */}
      <AnimatePresence>
        {selectedService && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[100] bg-primary-matte flex flex-col md:flex-row overflow-y-auto"
          >
          <div className="w-full md:w-1/2 h-[40vh] md:h-screen relative">
            <img 
              src={selectedService.img} 
              className="w-full h-full object-cover grayscale" 
              alt={selectedService.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-matte md:bg-gradient-to-r md:from-transparent md:to-primary-matte"></div>
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute top-6 left-6 w-12 h-12 bg-accent-strong text-black flex items-center justify-center hover:bg-white transition-all z-20"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="w-full md:w-1/2 p-8 md:p-16 lg:p-24 flex flex-col justify-center">
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="font-display text-6xl md:text-8xl text-accent-strong mb-6 leading-none uppercase tracking-tighter">
                {selectedService.title}
              </h2>
              <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 font-light">
                {selectedService.fullDesc}
              </p>
              
              <div className="mb-12">
                <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-6 px-3 border-l-2 border-accent-strong">
                  Neler Kazanacaksınız?
                </h4>
                <ul className="grid grid-cols-1 gap-4">
                  {selectedService.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-400 group">
                      <div className="w-1.5 h-1.5 bg-accent-strong group-hover:w-3 transition-all"></div>
                      <span className="text-sm uppercase tracking-wide">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={WHATSAPP_LINK} 
                  className="px-10 py-5 bg-accent-strong text-black font-black uppercase tracking-widest text-sm hover:bg-white transition-all shadow-2xl text-center"
                >
                  WhatsApp ile Şimdi Başla
                </a>
                <button 
                  onClick={() => setSelectedService(null)}
                  className="px-10 py-5 border border-white/20 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all"
                >
                  Geri Dön
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Sticky Navbar */}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-primary-matte/90 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className="font-display text-2xl tracking-tighter text-accent-strong md:text-3xl">
              İNCEK DÖVÜŞ SPOR KULÜBÜ
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm uppercase tracking-widest font-medium hover:text-accent-strong transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={WHATSAPP_LINK}
              className="px-6 py-2 bg-accent-strong text-black font-bold uppercase text-xs tracking-widest hover:scale-105 active:scale-95 transition-all"
            >
              Hemen Başla
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 w-full bg-primary-matte border-t border-white/10 p-6 md:hidden flex flex-col gap-6 items-center shadow-2xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-display tracking-widest hover:text-accent-strong transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={WHATSAPP_LINK}
              className="w-full py-4 bg-accent-strong text-black font-bold uppercase text-center tracking-widest"
            >
              WhatsApp ile Hemen Başla
            </a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <picture>
            <source media="(max-width: 768px)" srcSet={heroMobile} />
            <img 
              src={heroDesktop} 
              alt="Combat sports training background"
              className="w-full h-full object-cover opacity-50 scale-105 animate-pulse-slow"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-t from-primary-matte via-primary-matte/40 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="font-display text-5xl md:text-8xl leading-[0.9] text-white mb-6 uppercase tracking-tight">
              Gücünü Keşfet.<br />
              <span className="text-accent-strong">Disiplini Yaşa.</span>
            </h1>
            <p className="text-gray-300 text-base md:text-xl mb-8 md:mb-10 max-w-xl font-light leading-relaxed">
              Profesyonel eğitmenler eşliğinde Kickbox, Muaythai, Taekwondo ve Fitness eğitimleri ile potansiyelini zirveye taşı.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <a 
                href={WHATSAPP_LINK}
                className="px-8 py-4 md:px-10 md:py-5 bg-accent-strong text-black font-bold uppercase text-sm tracking-widest flex items-center justify-center gap-3 hover:bg-white transition-all transform hover:-translate-y-1 shadow-2xl"
              >
                <MessageSquare className="w-5 h-5" />
                <span>WhatsApp ile Başla</span>
              </a>
              <a 
                href="#services"
                className="px-8 py-4 md:px-10 md:py-5 border border-white/20 text-white font-bold uppercase text-sm tracking-widest flex items-center justify-center hover:bg-white/10 transition-all"
              >
                Dersleri İncele
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-[#0B0B0B]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="font-display text-5xl md:text-6xl uppercase tracking-tighter mb-4">
                Eğitim <span className="text-accent-strong">Programlarımız</span>
              </h2>
              <div className="h-1.5 w-32 bg-accent-strong"></div>
            </div>
            <p className="text-gray-400 max-w-xs uppercase text-xs tracking-[0.2em] font-bold">
              Uzman kadro ve disiplinli yaklaşım ile her seviyeye uygun dersler.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative h-[500px] overflow-hidden border border-white/5"
              >
                <img 
                  src={service.img} 
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-110"
                  alt={service.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full transform group-hover:-translate-y-2 transition-transform duration-500">
                  <h3 className="font-display text-3xl md:text-4xl mb-2 text-accent-strong tracking-tighter">{service.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-3">
                    {service.desc}
                  </p>
                  <button 
                    onClick={() => setSelectedService(service)}
                    className="inline-block py-2 px-6 bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-accent-strong transition-colors cursor-pointer"
                  >
                    Detaylı Bilgi
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-primary-matte overflow-hidden border-y border-white/5">
        <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent-strong opacity-10 blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2670&auto=format&fit=crop" 
              className="w-full aspect-[4/5] object-cover relative z-10 shadow-huge"
              alt="Gym environment"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-8 right-8 z-20 bg-accent-strong p-8 text-black hidden sm:block">
              <span className="font-display text-6xl leading-none">10+</span>
              <p className="font-bold text-xs uppercase tracking-widest mt-2">Deneyimli Eğitmen</p>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <h2 className="font-display text-5xl md:text-6xl uppercase leading-none mb-8">
              Kazanma <span className="text-accent-strong">Zihniyeti</span>
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 font-light italic border-l-4 border-accent-strong pl-6">
              "Disiplin, neyi yapmanız gerektiğini, yapmak istemediğinizde bile yapmaktır."
            </p>
            <p className="text-gray-400 leading-relaxed mb-10">
              İncek Dövüş Spor Kulübü olarak profesyonel antrenman ortamını, alanında uzman hocalarımızın tecrübesiyle harmanlıyoruz. Kickbox'tan Taekwondo'ya, Muay Thai'den çocuk derslerine kadar her branşta disiplin, saygı ve gelişim önceliğimizdir. Modern ekipmanlarımız ve güvenli ortamımızda her yaştan sporcuya ev sahipliği yapıyoruz.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {[
                { title: 'Deneyim', val: 'Profesyonel Antrenörler' },
                { title: 'Güvenlik', val: 'Sertifikalı Zemin & Ekipman' },
                { title: 'Esneklik', val: 'Geniş Ders Programı' },
                { title: 'Topluluk', val: 'Motivasyon Dolu Ortam' },
              ].map((item) => (
                <div key={item.title}>
                  <h4 className="text-accent-strong font-display text-xl uppercase mb-1">{item.title}</h4>
                  <p className="text-gray-500 text-xs uppercase tracking-wider">{item.val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-accent-strong text-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl md:text-7xl uppercase mb-4 tracking-tighter">Neden Bizi Seçmelisiniz?</h2>
            <div className="h-1 w-24 bg-black mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { icon: Phone, title: 'Hızlı İletişim', desc: 'Sorularınıza anında dönüş yapıyoruz.' },
              { icon: MessageSquare, title: 'Birebir İlgi', desc: 'Hocalarımız her öğrencimizin gelişimiyle yakından ilgilenir.' },
              { icon: MapPin, title: 'Merkezi Konum', desc: 'İncek ve Gölbaşı bölgesinin spor merkezi.' },
              { icon: Phone, title: 'Hizmet Kalitesi', desc: 'Yüksek standartlarda antrenman kalitesi.' },
            ].map((item, idx) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 border-2 border-black rounded-full flex items-center justify-center mb-6">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl uppercase mb-3">{item.title}</h3>
                <p className="text-black/70 text-sm leading-relaxed max-w-[200px]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-[#0B0B0B]">
        <div className="container mx-auto px-6">
          <h2 className="font-display text-5xl mb-12 text-center uppercase tracking-tighter">Kulüp <span className="text-accent-strong">Galerisi</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
            {galleryImages.map((img, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 0.98 }}
                onClick={() => setSelectedImageIndex(idx)}
                className={`relative overflow-hidden cursor-pointer group ${img.span}`}
              >
                <img 
                  src={img.src} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105" 
                  alt={`Gallery ${idx + 1}`}
                />
                <div className="absolute inset-0 bg-accent-strong/0 group-hover:bg-accent-strong/10 transition-all duration-500"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Posts Section */}
      <section id="posts" className="py-24 bg-primary-matte border-t border-white/5 relative">
        <div className="container mx-auto px-6 mb-16 text-center md:text-left">
          <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-4 leading-none">
            Antrenman <span className="text-accent-strong">Anları</span>
          </h2>
          <p className="text-gray-500 uppercase text-xs tracking-[0.3em] font-bold">@incekdovusvesporkulubu</p>
        </div>
        
        {/* Mobile: Vertical Snap Container | Desktop: Grid */}
        <div className="md:container md:mx-auto md:px-6">
          <div className="flex flex-col md:grid md:grid-cols-3 gap-0 md:gap-8 h-[70vh] md:h-auto overflow-y-auto snap-y snap-mandatory md:overflow-visible">
            {instagramPosts.map((url, idx) => {
              const postId = url.split('/reel/')[1].replace('/', '');
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="w-full h-full min-h-[70vh] md:min-h-0 md:aspect-[9/16] snap-center flex items-center justify-center bg-black/40 p-4 md:p-1"
                >
                  <div className="w-full h-full max-w-[400px] mx-auto overflow-hidden rounded-2xl md:rounded-xl shadow-2xl border border-white/5 relative bg-black">
                    <iframe
                      src={`https://www.instagram.com/reel/${postId}/embed/?captioned=0`}
                      className="w-full h-full border-0 absolute inset-0"
                      allowTransparency={true}
                      allowFullScreen={true}
                      scrolling="no"
                    ></iframe>
                  </div>
                </motion.div>
              );
            })}
          </div>
          
          <div className="flex md:hidden items-center justify-center gap-4 mt-8 text-accent-strong animate-bounce">
            <span className="text-[10px] uppercase font-black tracking-widest">Daha fazlası için kaydırın</span>
            <ChevronRight className="w-4 h-4 rotate-90" />
          </div>
        </div>
        
        <div className="container mx-auto px-6 mt-16 text-center">
          <a 
            href="https://www.instagram.com/incekdovusvesporkulubu" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.2em] py-4 px-8 border border-white/10 hover:bg-accent-strong hover:text-black transition-all"
          >
            <Instagram className="w-5 h-5" />
            PROFİLİ GÖRÜNTÜLE
          </a>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 bg-primary-matte flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 p-6 md:p-12 lg:p-24 flex flex-col justify-center">
          <h2 className="font-display text-5xl uppercase mb-8">Neredeyiz?</h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <MapPin className="text-accent-strong shrink-0" />
              <div>
                <p className="font-bold text-white uppercase tracking-wider mb-2">Adres</p>
                <p className="text-gray-400 leading-relaxed font-light">
                  Kızılcaşar, Zafer Cd. No:25, <br /> Gölbaşı/Ankara
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="text-accent-strong shrink-0" />
              <div>
                <p className="font-bold text-white uppercase tracking-wider mb-2">Telefon</p>
                <p className="text-gray-400">0542 360 85 44</p>
              </div>
            </div>
          </div>
          <a 
            href="https://maps.app.goo.gl/YourActualGoogleMapsLink" 
            target="_blank" 
            rel="noopener noreferrer"
            className="mt-12 inline-flex items-center gap-2 text-accent-strong border-b border-accent-strong pb-2 uppercase text-xs font-bold tracking-widest hover:text-white hover:border-white transition-all"
          >
            Yol Tarifi Al
          </a>
        </div>
        <div className="w-full md:w-1/2 h-[450px] md:h-auto overflow-hidden grayscale contrast-125 focus:grayscale-0 transition-all">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1532.1465243144807!2d32.77665790000001!3d39.8130889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d33934356e9c61%3A0xe5e13580436d4f7a!2zS8SxeullsY2HFn2FyLCBaYWZlciBDZC4gTm86MjUsIDA2ODMwIEfDtmxiYcW_aS9BbmthcmE!5e0!3m2!1str!2str!4v1714454500000!5m2!1str!2str" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-primary-matte border-t border-white/5 relative">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="font-display text-4xl md:text-8xl text-white uppercase mb-8 tracking-tighter leading-none">Hemen İletişime Geç ve İlk Antrenmanına Başla</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-6 mt-12">
              <a 
                href={WHATSAPP_LINK}
                className="group relative inline-flex items-center justify-center px-8 py-5 md:px-12 md:py-6 bg-accent-strong text-black font-black uppercase text-lg md:text-xl transition-all shadow-[0_0_50px_rgba(245,197,24,0.3)] hover:shadow-[0_0_80px_rgba(245,197,24,0.5)] overflow-hidden"
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
                <MessageSquare className="w-6 h-6 mr-3" />
                WhatsApp ile İLETİŞİME GEÇ
              </a>
            </div>
            <p className="mt-8 text-gray-500 font-mono text-sm tracking-widest">+90 542 360 85 44</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-20 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-start">
            <div className="flex flex-col items-start">
              <span className="font-display text-4xl text-accent-strong tracking-tighter mb-6">İNCEK DÖVÜŞ SK</span>
              <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
                Ankara'nın öncü dövüş sporları kulübü. Profesyonel antrenörler ve disiplinli bir ortamda kendinizi keşfedin.
              </p>
            </div>
            <div>
              <h4 className="font-display text-xl mb-6 uppercase tracking-widest text-white">Hızlı Erişim</h4>
              <ul className="space-y-4">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="text-gray-500 hover:text-accent-strong transition-colors uppercase text-xs tracking-widest">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display text-xl mb-6 uppercase tracking-widest text-white">Bizi Takip Edin</h4>
              <div className="flex gap-4">
                <a 
                  href="https://www.instagram.com/incekdovusvesporkulubu?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/5 flex items-center justify-center hover:bg-accent-strong hover:text-black transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href={WHATSAPP_LINK}
                  className="w-12 h-12 bg-white/5 flex items-center justify-center hover:bg-accent-strong hover:text-black transition-all"
                >
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 uppercase tracking-widest">
            <p>&copy; 2024 İNCEK DÖVÜŞ SPOR KULÜBÜ. TÜM HAKLARI SAKLIDIR.</p>
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              AKTİF KAYIT DÖNEMİ
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky WhatsApp Button */}
      <a 
        href={WHATSAPP_LINK}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-accent-strong text-black rounded-full shadow-huge flex items-center justify-center md:hidden animate-bounce-slow"
        aria-label="Contact via WhatsApp"
      >
        <MessageSquare className="w-8 h-8" />
      </a>
    </div>
  );
}
