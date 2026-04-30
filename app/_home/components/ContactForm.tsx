"use client";

import React from "react";

const ContactForm = () => {
  return (
    <form className="space-y-4">
      <input
        type="text"
        placeholder="Your Name"
        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
      />
      <input
        type="email"
        placeholder="Your Email"
        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
      />
      <textarea
        rows={4}
        placeholder="Your Message"
        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
      ></textarea>
      <button
        type="button"
        onClick={(e) => e.preventDefault()}
        className="w-full bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
      >
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;
