"use client";

import { motion, useScroll } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Mail, Phone, Clock } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const offices = [
  {
    city: "Detroit",
    country: "USA",
    label: "Headquarters",
    address: "4200 Industrial Blvd, Detroit, MI 48201",
    email: "info@clykur.com",
  },
  {
    city: "Munich",
    country: "Germany",
    label: "Europe",
    address: "Industriestraße 88, 80939 Munich",
    email: "info@clykur.com",
  },
  {
    city: "Singapore",
    country: "Singapore",
    label: "Asia-Pacific",
    address: "1 Engineering Drive, Singapore 117576",
    email: "info@clykur.com",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    requirements: "",
  });
  const { scrollYProgress } = useScroll();

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  return (
    <div className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden selection:bg-[#F97316] selection:text-white">
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#F97316] z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />
      <Navbar />

      <main>
        {/* HERO */}
        <section className="relative min-h-[60vh] flex items-end border-b-2 border-white overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="absolute top-8 right-8 font-black text-[clamp(80px,18vw,260px)] leading-none text-[#0D0D0D] select-none pointer-events-none">
            05
          </div>
          <div className="relative z-10 container mx-auto px-4 md:px-6 pb-12 md:pb-16 pt-36 md:pt-40">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 border-2 border-[#F97316] px-4 py-2 mb-6 md:mb-8">
                <div className="w-2 h-2 bg-[#F97316]" />
                <span className="text-[#F97316] font-bold text-xs tracking-[0.3em] uppercase">
                  Let's Work Together
                </span>
              </div>
              <h1 className="text-[clamp(48px,10vw,120px)] font-black uppercase tracking-tighter leading-none mb-4 md:mb-6">
                Contact
              </h1>
              <p className="text-lg md:text-xl text-[#A1A1AA] font-medium max-w-lg">
                Ready to build something extraordinary? Start here.
              </p>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#F97316]" />
        </section>

        {/* COMMAND CENTER */}
        <section className="border-b-2 border-white">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y-2 lg:divide-y-0 lg:divide-x-2 divide-white">
              {/* FORM */}
              <div className="p-6 md:p-12 lg:p-16 bg-[#0D0D0D]">
                <div className="text-[#F97316] font-bold tracking-[0.3em] uppercase text-xs mb-3">
                  Step 01
                </div>
                <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-8 md:mb-12">
                  Send a Brief
                </h2>
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="space-y-5 md:space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
                    {[
                      {
                        name: "name",
                        label: "Full Name",
                        placeholder: "Your name",
                        type: "text",
                      },
                      {
                        name: "company",
                        label: "Company",
                        placeholder: "Company name",
                        type: "text",
                      },
                    ].map((f) => (
                      <div key={f.name}>
                        <label className="block text-xs font-black tracking-[0.25em] uppercase mb-3 text-[#A1A1AA]">
                          {f.label}
                        </label>
                        <input
                          data-testid={`input-${f.name}`}
                          type={f.type}
                          name={f.name}
                          value={form[f.name as keyof typeof form]}
                          onChange={handleChange}
                          placeholder={f.placeholder}
                          className="w-full bg-[#111111] border-2 border-[#333] px-4 py-3 md:px-5 md:py-4 font-medium text-white placeholder-[#444] focus:border-[#F97316] focus:outline-none transition-colors"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
                    {[
                      {
                        name: "email",
                        label: "Email",
                        placeholder: "you@company.com",
                        type: "email",
                      },
                      {
                        name: "phone",
                        label: "Phone",
                        placeholder: "+1 000 000 0000",
                        type: "tel",
                      },
                    ].map((f) => (
                      <div key={f.name}>
                        <label className="block text-xs font-black tracking-[0.25em] uppercase mb-3 text-[#A1A1AA]">
                          {f.label}
                        </label>
                        <input
                          data-testid={`input-${f.name}`}
                          type={f.type}
                          name={f.name}
                          value={form[f.name as keyof typeof form]}
                          onChange={handleChange}
                          placeholder={f.placeholder}
                          className="w-full bg-[#111111] border-2 border-[#333] px-4 py-3 md:px-5 md:py-4 font-medium text-white placeholder-[#444] focus:border-[#F97316] focus:outline-none transition-colors"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-xs font-black tracking-[0.25em] uppercase mb-3 text-[#A1A1AA]">
                      Project Requirements
                    </label>
                    <textarea
                      data-testid="input-requirements"
                      name="requirements"
                      value={form.requirements}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Describe your project — volumes, materials, tolerances, timelines..."
                      className="w-full bg-[#111111] border-2 border-[#333] px-4 py-3 md:px-5 md:py-4 font-medium text-white placeholder-[#444] focus:border-[#F97316] focus:outline-none transition-colors resize-none"
                    />
                  </div>
                  <button
                    data-testid="button-submit"
                    type="submit"
                    className="w-full bg-[#F97316] border-2 border-[#F97316] py-4 md:py-5 font-black tracking-[0.2em] uppercase text-base md:text-lg hover:bg-transparent hover:text-[#F97316] transition-all"
                  >
                    Submit Brief →
                  </button>
                </form>
              </div>

              {/* DETAILS */}
              <div className="p-6 md:p-12 lg:p-16 bg-[#050505] flex flex-col">
                <div className="text-[#F97316] font-bold tracking-[0.3em] uppercase text-xs mb-3">
                  Step 02
                </div>
                <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-8 md:mb-12">
                  We Respond in 2hrs
                </h2>
                <div className="flex flex-col border-2 border-white divide-y-2 divide-white mb-8 md:mb-12">
                  {[
                    {
                      icon: <MapPin size={16} />,
                      label: "Headquarters",
                      val: "4200 Industrial Blvd, Detroit, MI 48201",
                    },
                    {
                      icon: <Mail size={16} />,
                      label: "General Enquiries",
                      val: "info@clykur.com",
                    },
                    {
                      icon: <Phone size={16} />,
                      label: "Main Line",
                      val: "+1 (313) 900-4200",
                    },
                    {
                      icon: <Clock size={16} />,
                      label: "Hours",
                      val: "Mon–Fri 07:00–19:00 EST",
                    },
                  ].map((d) => (
                    <div
                      key={d.label}
                      className="flex items-start gap-4 md:gap-5 p-5 md:p-6 bg-[#0D0D0D] hover:bg-[#111111] transition-colors"
                    >
                      <div className="text-[#F97316] mt-1 shrink-0">
                        {d.icon}
                      </div>
                      <div>
                        <div className="text-xs font-black tracking-[0.25em] uppercase text-[#A1A1AA] mb-1">
                          {d.label}
                        </div>
                        <div className="font-bold text-sm md:text-base break-words">
                          {d.val}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-2 border-[#FACC15] p-5 md:p-6">
                  <div className="text-[#FACC15] font-black tracking-[0.2em] uppercase text-xs mb-3">
                    Response Guarantee
                  </div>
                  <p className="text-[#A1A1AA] font-medium text-sm md:text-base">
                    Every brief receives a scoped technical response within 2
                    business hours during weekday operating hours.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* OFFICES */}
        <section className="border-b-2 border-white bg-[#0D0D0D]">
          <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 border-b-2 border-white pb-8 mb-10 md:mb-16">
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
                  Global Offices
                </h2>
                <span className="text-[#A1A1AA] font-bold tracking-[0.2em] uppercase text-xs">
                  3 Locations
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px bg-white border-2 border-white">
                {offices.map((o, i) => (
                  <div
                    key={i}
                    className="bg-[#111111] p-6 md:p-10 hover:bg-[#050505] transition-colors group"
                  >
                    <div className="text-[#F97316] font-black tracking-[0.3em] uppercase text-xs mb-4 md:mb-6">
                      {o.label}
                    </div>
                    <div className="text-[clamp(32px,5vw,64px)] font-black uppercase tracking-tighter leading-none mb-2">
                      {o.city}
                    </div>
                    <div className="text-[#A1A1AA] font-bold uppercase tracking-[0.2em] text-sm mb-6 md:mb-8">
                      {o.country}
                    </div>
                    <div className="border-t-2 border-[#222] group-hover:border-[#F97316] transition-colors pt-5 md:pt-6 space-y-2">
                      <p className="text-[#A1A1AA] text-sm font-medium">
                        {o.address}
                      </p>
                      <p className="text-[#F97316] font-bold text-sm">
                        {o.email}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
