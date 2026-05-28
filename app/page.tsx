"use client";
import LiquidMetalHero from "@/components/liquid-metal-hero";
import { motion } from "framer-motion";

const services = [
  { title: "Web Dizayn", desc: "Premium va responsive saytlar", icon: "🎨" },
  { title: "Mobile App", desc: "iOS va Android ilovalar", icon: "📱" },
  { title: "SEO", desc: "Google da birinchi oringa chiqish", icon: "🚀" },
  { title: "Branding", desc: "Logo va korporativ uslub", icon: "✨" },
];

const portfolio = [
  { title: "E-commerce sayt", tag: "Web" },
  { title: "Restoran ilovasi", tag: "Mobile" },
  { title: "Korporativ sayt", tag: "Branding" },
  { title: "Online talim", tag: "Web" },
  { title: "Fitnes ilovasi", tag: "Mobile" },
  { title: "Real Estate", tag: "Web" },
];

export default function Home() {
  return (
    <main className="bg-black text-white">
      <LiquidMetalHero
        badge="Premium Agency"
        title="We Build Digital Excellence"
        subtitle="Zamonaviy web saytlar va digital xizmatlar."
        primaryCtaLabel="Boglanish"
        secondaryCtaLabel="Ishlarimiz"
        features={["Zamonaviy Dizayn", "Tez Ishlash", "Mobile Friendly"]}
      />

      <section className="py-24 px-6 max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-16"
        >
          Xizmatlarimiz
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="border border-white/10 rounded-2xl p-6 bg-white/5 hover:bg-white/10 transition-colors"
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-white/60 text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-16"
        >
          Portfoliomiz
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolio.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="border border-white/10 rounded-2xl h-48 bg-white/5 hover:bg-white/10 flex flex-col justify-end p-6 cursor-pointer transition-colors"
            >
              <span className="text-xs text-white/40 mb-1">{p.tag}</span>
              <h3 className="text-lg font-semibold">{p.title}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-6">Loyiha boshlaylikmi?</h2>
          <p className="text-white/60 mb-8">Biz bilan boglanin va goyangizni reallikka aylantiramiz.</p>
          <button className="bg-white text-black font-semibold px-8 py-4 rounded-full hover:bg-white/90 transition-colors">
            Boglanish
          </button>
        </motion.div>
      </section>
    </main>
  );
}