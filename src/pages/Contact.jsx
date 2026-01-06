import React, { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with your email API or mailto
    alert(`Thank you, ${form.name}! Your message has been sent.`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="max-w-4xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold mb-8 text-center">Contact Me</h2>
      <p className="text-gray-400 text-center mb-12">
        Feel free to reach out for collaborations or freelance work.
      </p>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Mail className="text-emerald-500" />
            <span>hemantapxy@email.com</span>
          </div>
          <div className="flex items-center gap-4">
            <Phone className="text-emerald-500" />
            <span>+91 8260922913</span>
          </div>
          <div className="flex items-center gap-4">
            <MapPin className="text-emerald-500" />
            <span>Bhubaneswar, India</span>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 bg-[#0f0f0f] p-6 rounded-2xl shadow-md"
        >
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="bg-[#050505] text-white px-4 py-3 rounded-md focus:outline-none border border-white/10"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="bg-[#050505] text-white px-4 py-3 rounded-md focus:outline-none border border-white/10"
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="5"
            placeholder="Your Message"
            required
            className="bg-[#050505] text-white px-4 py-3 rounded-md focus:outline-none border border-white/10 resize-none"
          />
          <button
            type="submit"
            className="bg-emerald-500 text-black font-bold py-3 rounded-lg hover:bg-emerald-600 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
