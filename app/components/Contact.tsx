"use client";

import { useState } from 'react';
import { FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 px-4 bg-dark">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading mb-4 text-secondary">
            Ready to Launch Your Channel?
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Get a customized quote for your satellite broadcast needs. Our experts are standing by to help you go live.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Information */}
          <div className="space-y-8 order-2 lg:order-1">
            <div>
              <h3 className="text-xl lg:text-2xl font-heading mb-6 text-accent">Get In Touch</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <FaWhatsapp className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-white">WhatsApp</p>
                    <p className="text-gray-400">+971 50 123 4567</p>
                    <p className="text-sm text-gray-500">Available 24/7 for urgent support</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <FaPhone className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-white">Phone</p>
                    <p className="text-gray-400">+971 4 567 8900</p>
                    <p className="text-sm text-gray-500">Business hours: 9 AM - 6 PM GST</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <FaEnvelope className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-white">Email</p>
                    <p className="text-gray-400">hello@beamline.tv</p>
                    <p className="text-sm text-gray-500">Response within 2 hours</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <FaMapMarkerAlt className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-white">Location</p>
                    <p className="text-gray-400">Dubai Media City, UAE</p>
                    <p className="text-sm text-gray-500">Serving the entire MENA region</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/971501234567"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-full transition-colors flex items-center justify-center space-x-2"
              >
                <FaWhatsapp className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
              <button className="w-full sm:w-auto bg-secondary hover:bg-secondary/90 text-dark font-semibold px-6 py-3 rounded-full transition-colors">
                Schedule Call
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="order-1 lg:order-2">
            <div className="bg-primary/10 p-6 lg:p-8 rounded-xl border border-primary/20">
              <h3 className="text-xl lg:text-2xl font-heading mb-6 text-accent">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-accent mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark border border-primary/30 rounded-lg text-white placeholder-gray-500 focus:border-secondary focus:outline-none"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-accent mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark border border-primary/30 rounded-lg text-white placeholder-gray-500 focus:border-secondary focus:outline-none"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-accent mb-2">
                    Company/Channel
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark border border-primary/30 rounded-lg text-white placeholder-gray-500 focus:border-secondary focus:outline-none"
                    placeholder="Your company or channel name"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-accent mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark border border-primary/30 rounded-lg text-white placeholder-gray-500 focus:border-secondary focus:outline-none resize-none"
                    placeholder="Tell us about your broadcast requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-secondary hover:bg-secondary/90 text-dark font-semibold py-3 rounded-lg transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
