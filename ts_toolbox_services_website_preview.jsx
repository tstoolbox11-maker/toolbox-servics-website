import { Phone, Mail, MapPin, Hammer, Truck, Trees, SprayCan } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

function slowScrollToId(id, duration = 900) {
  const el = document.getElementById(id);
  if (!el) return;

  const targetY = el.getBoundingClientRect().top + window.pageYOffset - 80;
  const startY = window.pageYOffset;
  const diff = targetY - startY;

  let start = null;

  function step(timestamp) {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);

    const ease = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    window.scrollTo(0, startY + diff * ease);

    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

function FadeInSection({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);

  const services = [
    {
      id: 'landscaping',
      title: 'Landscaping & Lawn Care',
      text: 'Mowing, trimming, cleanups, mulch, brush removal.',
      details: 'Full lawn maintenance including mowing, edging, trimming hedges, seasonal cleanups, mulch installation, and brush removal.',
      price: 'Contact for free estimate',
      icon: <Trees className="w-10 h-10" />,
    },
    {
      id: 'junk',
      title: 'Junk Removal',
      text: 'Furniture, debris, appliances, garage cleanouts.',
      details: 'We remove unwanted items including furniture, appliances, yard debris, and full cleanouts.',
      price: 'Contact for free estimate',
      icon: <Truck className="w-10 h-10" />,
    },
    {
      id: 'handyman',
      title: 'Handyman Services',
      text: 'Repairs, installs, maintenance, general fixes.',
      details: 'Small home repairs, fixture installations, and general maintenance work.',
      price: 'Contact for free estimate',
      icon: <Hammer className="w-10 h-10" />,
    },
    {
      id: 'pressure',
      title: 'Pressure Washing',
      text: 'Driveways, sidewalks, siding, patios.',
      details: 'High-pressure cleaning for exterior surfaces to remove dirt and mold.',
      price: 'Contact for free estimate',
      icon: <SprayCan className="w-10 h-10" />,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">

      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold">T's Toolbox Services</h1>
          <button
            onClick={() => slowScrollToId('contact')}
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-xl"
          >
            Free Estimate
          </button>
        </div>
      </header>

      <section className="bg-gradient-to-b from-gray-900 to-gray-700 text-white text-center py-28 px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Reliable Property Services. We Handle the Dirty Work.
        </h1>

        <div className="grid md:grid-cols-4 gap-4 max-w-5xl mx-auto mt-10">
          {services.map((s) => (
            <button
              key={s.id}
              onClick={() => slowScrollToId(s.id)}
              className="bg-white/10 hover:bg-white/20 p-6 rounded-2xl"
            >
              <p className="font-semibold">{s.title}</p>
              <p className="text-sm text-gray-200">{s.text}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <motion.div
              key={service.id}
              id={service.id}
              onClick={() => setSelected(service)}
              className="cursor-pointer bg-white p-8 rounded-3xl shadow hover:shadow-xl transition"
            >
              <div className="text-orange-500 mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.text}</p>
            </motion.div>
          ))}
        </div>

        {selected && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-6" onClick={() => setSelected(null)}>
            <div className="bg-white p-8 rounded-2xl max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
              <h2 className="text-2xl font-bold mb-3">{selected.title}</h2>
              <p className="mb-2">{selected.details}</p>
              <p className="font-semibold text-orange-600">{selected.price}</p>
              <button className="mt-4 bg-orange-500 text-white px-4 py-2 rounded-xl" onClick={() => setSelected(null)}>
                Close
              </button>
            </div>
          </div>
        )}
      </section>

      {/* CONTACT PAGE */}
      <FadeInSection>
        <section id="contact" className="bg-gray-900 text-white py-24 px-6 text-center">
          <h2 className="text-4xl font-bold mb-10">Contact Us</h2>
          <p className="text-gray-300 mb-12">Free estimates available — fast response times</p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

            <a href="tel:8432512562" className="bg-white/10 hover:bg-white/20 p-8 rounded-3xl transition">
              <Phone className="mx-auto mb-3 w-10 h-10 text-orange-400" />
              <p className="font-semibold">Call Us</p>
              <p>(843) 251-2562</p>
            </a>

            <a href="mailto:tstoolbox11@gmail.com" className="bg-white/10 hover:bg-white/20 p-8 rounded-3xl transition">
              <Mail className="mx-auto mb-3 w-10 h-10 text-orange-400" />
              <p className="font-semibold">Email</p>
              <p>tstoolbox11@gmail.com</p>
            </a>

            <div className="bg-white/10 p-8 rounded-3xl">
              <MapPin className="mx-auto mb-3 w-10 h-10 text-orange-400" />
              <p className="font-semibold">Service Area</p>
              <p>Socastee & Surrounding Areas</p>
            </div>

          </div>
        </section>
      </FadeInSection>

      <footer className="bg-black text-gray-400 text-center py-6 text-sm">
        © 2026 T's Toolbox Services
      </footer>

    </div>
  );
}
