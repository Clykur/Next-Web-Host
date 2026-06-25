import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Mail, Phone, Clock } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", requirements: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
  }

  const offices = [
    { city: "Detroit", country: "USA", label: "HEADQUARTERS", address: "4200 Industrial Blvd, Detroit, MI 48201", email: "hq@clykur.com" },
    { city: "Munich", country: "Germany", label: "EUROPE", address: "Industriestraße 88, 80939 Munich", email: "eu@clykur.com" },
    { city: "Singapore", country: "Singapore", label: "ASIA-PACIFIC", address: "1 Engineering Drive, Singapore 117576", email: "apac@clykur.com" },
  ];

  return (
    <div className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden selection:bg-[#F97316] selection:text-white">
      <Navbar />

      <main className="pt-32">
        {/* Page Hero */}
        <section className="relative py-24 px-6 container mx-auto flex flex-col items-center justify-center text-center overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] font-black text-[#111111] z-0 select-none pointer-events-none">
            05
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-6">CONTACT</h1>
            <p className="text-xl md:text-2xl text-[#F97316] font-bold tracking-widest">
              Ready to build something extraordinary?
            </p>
          </motion.div>
        </section>

        {/* Command Center */}
        <section className="py-16 border-y-2 border-white bg-[#0D0D0D]">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-2 border-white">
              {/* Form */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-10 lg:p-14 border-b-2 lg:border-b-0 lg:border-r-2 border-white"
              >
                <div className="text-[#F97316] font-bold tracking-widest uppercase mb-2 text-sm">Initiate Contact</div>
                <h2 className="text-3xl font-black uppercase tracking-tight mb-10">Send a Brief</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold tracking-widest uppercase mb-2 text-[#A1A1AA]">Name</label>
                      <input
                        data-testid="input-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full bg-[#111111] border-2 border-white px-4 py-3 font-medium text-white focus:border-[#F97316] focus:outline-none transition-colors"
                        placeholder="Full name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold tracking-widest uppercase mb-2 text-[#A1A1AA]">Company</label>
                      <input
                        data-testid="input-company"
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        className="w-full bg-[#111111] border-2 border-white px-4 py-3 font-medium text-white focus:border-[#F97316] focus:outline-none transition-colors"
                        placeholder="Company name"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold tracking-widest uppercase mb-2 text-[#A1A1AA]">Email</label>
                      <input
                        data-testid="input-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full bg-[#111111] border-2 border-white px-4 py-3 font-medium text-white focus:border-[#F97316] focus:outline-none transition-colors"
                        placeholder="you@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold tracking-widest uppercase mb-2 text-[#A1A1AA]">Phone</label>
                      <input
                        data-testid="input-phone"
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full bg-[#111111] border-2 border-white px-4 py-3 font-medium text-white focus:border-[#F97316] focus:outline-none transition-colors"
                        placeholder="+1 000 000 0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-widest uppercase mb-2 text-[#A1A1AA]">Project Requirements</label>
                    <textarea
                      data-testid="input-requirements"
                      name="requirements"
                      value={form.requirements}
                      onChange={handleChange}
                      rows={5}
                      className="w-full bg-[#111111] border-2 border-white px-4 py-3 font-medium text-white focus:border-[#F97316] focus:outline-none transition-colors resize-none"
                      placeholder="Describe your project, volumes, materials, and timelines..."
                    />
                  </div>
                  <button
                    data-testid="button-submit"
                    type="submit"
                    className="w-full bg-[#F97316] text-white border-2 border-[#F97316] py-4 font-black tracking-widest uppercase text-lg hover:bg-transparent hover:text-[#F97316] transition-all"
                  >
                    Submit Brief
                  </button>
                </form>
              </motion.div>

              {/* Company Info */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-10 lg:p-14 flex flex-col gap-0"
              >
                <div className="text-[#F97316] font-bold tracking-widest uppercase mb-2 text-sm">Operations</div>
                <h2 className="text-3xl font-black uppercase tracking-tight mb-10">Contact Details</h2>
                <div className="flex flex-col divide-y-2 divide-white border-2 border-white">
                  {[
                    { icon: <MapPin size={18} />, label: "Headquarters", value: "4200 Industrial Blvd, Detroit, MI 48201, USA" },
                    { icon: <Mail size={18} />, label: "General Enquiries", value: "contact@clykur.com" },
                    { icon: <Phone size={18} />, label: "Main Line", value: "+1 (313) 900-4200" },
                    { icon: <Clock size={18} />, label: "Business Hours", value: "Mon–Fri 07:00–19:00 EST" },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-4 items-start p-6">
                      <div className="text-[#F97316] mt-1 shrink-0">{item.icon}</div>
                      <div>
                        <div className="text-xs font-bold tracking-widest uppercase text-[#A1A1AA] mb-1">{item.label}</div>
                        <div className="font-bold text-white">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Offices */}
        <section className="py-24 container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black uppercase tracking-widest mb-12 border-b-2 border-white pb-6">Global Offices</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-2 border-white divide-y-2 md:divide-y-0 md:divide-x-2 divide-white">
              {offices.map((o) => (
                <div key={o.city} className="p-8 bg-[#0D0D0D] hover:bg-[#111111] transition-colors">
                  <div className="text-[#F97316] font-bold tracking-widest uppercase text-xs mb-4">{o.label}</div>
                  <div className="text-5xl font-black uppercase tracking-tighter mb-1">{o.city}</div>
                  <div className="text-[#A1A1AA] font-bold uppercase tracking-widest text-sm mb-6">{o.country}</div>
                  <div className="text-sm text-[#A1A1AA] font-medium mb-2">{o.address}</div>
                  <div className="text-sm text-[#F97316] font-bold">{o.email}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
