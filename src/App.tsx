import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ChevronRight, Star, Menu, X, Instagram, Facebook, Phone, MapPin, Mail } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Kerupuk Udang Premium',
    description: 'Dibuat dari udang segar pilihan, renyah dan gurih.',
    price: 'Rp 45.000',
    color: 'bg-orange-100',
    tag: 'Best Seller'
  },
  {
    id: 2,
    name: 'Kerupuk Ikan Tenggiri',
    description: 'Cita rasa ikan tenggiri asli yang khas dan lezat.',
    price: 'Rp 40.000',
    color: 'bg-stone-100',
    tag: 'Classic'
  },
  {
    id: 3,
    name: 'Kerupuk Bawang',
    description: 'Aroma bawang putih yang kuat dengan tekstur yang empuk.',
    price: 'Rp 25.000',
    color: 'bg-yellow-50',
    tag: 'Favorite'
  },
  {
    id: 4,
    name: 'Kerupuk Palembang',
    description: 'Bentuk keriting khas dengan rasa ikan yang nendang.',
    price: 'Rp 42.000',
    color: 'bg-red-50',
    tag: 'Traditional'
  }
];

const features = [
  { title: 'Bahan Alami', description: 'Tanpa pengawet buatan, hanya bahan segar berkualitas.' },
  { title: 'Resep Warisan', description: 'Diolah menggunakan resep turun temurun sejak 1980.' },
  { title: 'Dijemur Matahari', description: 'Proses pengeringan tradisional untuk kerenyahan maksimal.' }
];

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-gold-200">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-serif font-bold text-stone-800 tracking-wider">
            KRUPUK<span className="text-gold-600">KU.</span>
          </div>

          <div className="hidden md:flex items-center space-x-8 text-stone-600 font-medium text-sm tracking-wide">
            <a href="#home" className="hover:text-gold-600 transition-colors">BERANDA</a>
            <a href="#about" className="hover:text-gold-600 transition-colors">TENTANG KAMI</a>
            <a href="#products" className="hover:text-gold-600 transition-colors">PRODUK</a>
            <a href="#process" className="hover:text-gold-600 transition-colors">PROSES</a>
            <a href="#contact" className="px-5 py-2 bg-gold-600 text-white rounded-full hover:bg-gold-700 transition-colors">
              HUBUNGI KAMI
            </a>
          </div>

          <button className="md:hidden text-stone-800" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-6 text-xl font-serif text-stone-800 text-center">
              <a href="#home" onClick={() => setMobileMenuOpen(false)}>BERANDA</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>TENTANG KAMI</a>
              <a href="#products" onClick={() => setMobileMenuOpen(false)}>PRODUK</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>HUBUNGI KAMI</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-[#f5f5f4]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent"></div>
          {/* Placeholder for Hero Image - simulating a warm elegant texture */}
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-stone-100 via-stone-200 to-stone-300 opacity-70"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="block text-gold-600 font-medium tracking-[0.2em] mb-4 text-sm md:text-base">
              TRADISI SEJAK 1980
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-stone-800 mb-6 leading-tight">
              Renyahnya <br /> <span className="italic text-stone-600">Cita Rasa</span> Nusantara
            </h1>
            <p className="text-stone-600 max-w-xl mx-auto mb-10 text-lg leading-relaxed">
              Kami menghadirkan kerupuk autentik berkualitas premium, diolah dari bahan pilihan untuk menemani setiap momen bersantap Anda.
            </p>
            <div className="flex justify-center gap-4">
              <a href="#products" className="group px-8 py-4 bg-stone-800 text-gold-50 inline-flex items-center gap-2 hover:bg-stone-700 transition-all rounded-full tracking-wide">
                Lihat Koleksi
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About / Heritage Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-stone-100 overflow-hidden relative rounded-2xl">
                {/* Placeholder Image */}
                <div className="absolute inset-0 bg-stone-200 flex items-center justify-center text-stone-400 font-serif text-2xl">
                  Foto Proses Pembuatan
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-gold-100 p-8 flex flex-col justify-center items-center text-center rounded-full z-10 shadow-lg hidden md:flex">
                <span className="text-4xl font-serif font-bold text-gold-700">40+</span>
                <span className="text-stone-600 text-sm mt-1 uppercase tracking-wider">Tahun Pengalaman</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-serif text-stone-800 mb-6">Diolah dengan Hati,<br />Disajikan dengan Bangga</h2>
              <p className="text-stone-600 mb-6 leading-relaxed">
                Setiap keping kerupuk kami menceritakan kisah tentang dedikasi. Dimulai dari pemilihan udang dan ikan segar dari nelayan lokal, hingga proses pengeringan di bawah sinar matahari tropis yang sempurna.
              </p>
              <p className="text-stone-600 mb-8 leading-relaxed">
                Kami percaya bahwa rasa enak tidak bisa diburu-buru. Itulah sebabnya kami tetap mempertahankan metode tradisional, memastikan tekstur yang renyah dan rasa yang otentik di setiap gigitan.
              </p>

              <div className="space-y-4">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-gold-100 flex items-center justify-center text-gold-600 shrink-0">
                      <Star className="w-3 h-3 fill-current" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-stone-800">{feature.title}</h4>
                      <p className="text-sm text-stone-500">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-24 bg-stone-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold-600 font-medium tracking-widest text-sm uppercase">Koleksi Kami</span>
            <h2 className="text-4xl font-serif text-stone-800 mt-3 mb-4">Varian Favorit Keluarga</h2>
            <div className="w-24 h-1 bg-gold-400 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group bg-white rounded-2xl p-6 hover:shadow-xl transition-all border border-stone-100"
              >
                <div className={`aspect-square ${product.color} rounded-xl mb-6 relative overflow-hidden flex items-center justify-center`}>
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-medium text-stone-800 shadow-sm">
                    {product.tag}
                  </div>
                  {/* Placeholder Product Image */}
                  <div className="text-stone-400 font-serif italic text-lg opacity-50 group-hover:scale-105 transition-transform duration-500">
                    {product.name}
                  </div>
                </div>
                <h3 className="text-xl font-serif text-stone-800 mb-2">{product.name}</h3>
                <p className="text-stone-500 text-sm mb-4 min-h-[40px]">{product.description}</p>
                <div className="flex justify-between items-center border-t border-stone-100 pt-4">
                  <span className="font-bold text-gold-700">{product.price}</span>
                  <button className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-gold-600 hover:text-white transition-colors">
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="#" className="inline-block border-b border-stone-800 pb-1 text-stone-800 hover:text-gold-600 hover:border-gold-600 transition-colors uppercase text-sm tracking-widest font-medium">
              Lihat Semua Produk
            </a>
          </div>
        </div>
      </section>

      {/* Process / Parallax Section (Simulated) */}
      <section id="process" className="py-24 bg-stone-900 text-stone-100 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#c8864d 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-gold-400 font-medium tracking-widest text-sm uppercase">Proses Kami</span>
              <h2 className="text-4xl md:text-5xl font-serif text-white mt-3 mb-6">Kualitas yang Terjaga dari Hulu ke Hilir</h2>
              <p className="text-stone-400 mb-8 text-lg leading-relaxed">
                Kami memastikan setiap langkah produksi memenuhi standar kebersihan dan kualitas tertinggi, tanpa meninggalkan sentuhan personal tangan-tangan terampil pengrajin kami.
              </p>
              <button className="px-8 py-3 border border-stone-600 text-stone-300 hover:border-gold-500 hover:text-gold-500 transition-all rounded-full">
                Pelajari Lebih Lanjut
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {/* Process Steps Placeholders */}
              <div className="aspect-square bg-stone-800 rounded-2xl p-6 flex flex-col justify-between border border-stone-700/50">
                <span className="text-4xl font-serif text-stone-700">01</span>
                <p className="font-medium text-stone-300">Pemilihan Bahan</p>
              </div>
              <div className="aspect-square bg-stone-800 rounded-2xl p-6 flex flex-col justify-between border border-stone-700/50 mt-8">
                <span className="text-4xl font-serif text-stone-700">02</span>
                <p className="font-medium text-stone-300">Pengadonan</p>
              </div>
              <div className="aspect-square bg-stone-800 rounded-2xl p-6 flex flex-col justify-between border border-stone-700/50">
                <span className="text-4xl font-serif text-stone-700">03</span>
                <p className="font-medium text-stone-300">Pengukusan</p>
              </div>
              <div className="aspect-square bg-stone-800 rounded-2xl p-6 flex flex-col justify-between border border-stone-700/50 mt-8">
                <span className="text-4xl font-serif text-stone-700">04</span>
                <p className="font-medium text-stone-300">Penjemuran</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-stone-50 pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <div className="text-2xl font-serif font-bold text-stone-800 tracking-wider mb-6">
                KRUPUK<span className="text-gold-600">KU.</span>
              </div>
              <p className="text-stone-500 leading-relaxed mb-6">
                Menghadirkan kerenyahan terbaik dari resep warisan nusantara ke meja makan Anda.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 hover:bg-gold-600 hover:text-white transition-all">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 hover:bg-gold-600 hover:text-white transition-all">
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-serif font-bold text-stone-800 mb-6">Navigasi</h4>
              <ul className="space-y-4 text-stone-500">
                <li><a href="#home" className="hover:text-gold-600 transition-colors">Beranda</a></li>
                <li><a href="#about" className="hover:text-gold-600 transition-colors">Tentang Kami</a></li>
                <li><a href="#products" className="hover:text-gold-600 transition-colors">Produk</a></li>
                <li><a href="#process" className="hover:text-gold-600 transition-colors">Proses</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-stone-800 mb-6">Kontak</h4>
              <ul className="space-y-4 text-stone-500">
                <li className="flex gap-3 items-start">
                  <MapPin className="w-5 h-5 text-gold-600 shrink-0" />
                  <span>Jl. Nusantara No. 123,<br />Sidoarjo, Jawa Timur</span>
                </li>
                <li className="flex gap-3 items-center">
                  <Phone className="w-5 h-5 text-gold-600 shrink-0" />
                  <span>+62 812 3456 7890</span>
                </li>
                <li className="flex gap-3 items-center">
                  <Mail className="w-5 h-5 text-gold-600 shrink-0" />
                  <span>info@krupukku.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-stone-800 mb-6">Newsletter</h4>
              <p className="text-stone-500 mb-4 text-sm">Dapatkan info promo dan produk terbaru.</p>
              <form className="flex">
                <input type="email" placeholder="Email Anda" className="bg-white border border-stone-200 px-4 py-2 rounded-l-lg focus:outline-none focus:border-gold-400 w-full" />
                <button className="bg-stone-800 text-white px-4 py-2 rounded-r-lg hover:bg-stone-700 transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-stone-200 pt-8 text-center text-stone-400 text-sm">
            &copy; 2026 KrupukKu Nusantara. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
