"use client"
import { Menu, X, Phone, MessageSquare, MapPin, Check } from "lucide-react"
import type React from "react"
import { useState, useEffect } from "react"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Contact() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedDay, setSelectedDay] = useState("")

  const weekdayTimes = ["02:00 PM", "06:30 PM"]
  const saturdayTimes = ["11:00 AM", "06:00 PM"]

  const getAvailableTimes = () => {
    if (!selectedDay || selectedDay === "Sunday") return []
    return selectedDay === "Saturday" ? saturdayTimes : weekdayTimes
  }

  const availableTimes = getAvailableTimes()

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)

    const data = {
      fullName: formData.get("fullName"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      address: formData.get("address"),
      service: formData.get("service"),
      day: formData.get("day"),
      time: formData.get("time"),
    }

    try {
      await fetch("/api/send-quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      alert("Thanks for booking an appointment request! We will contact you within 24 hours to confirm your quote.")
      e.currentTarget.reset()
    } catch (error) {
      alert("Thanks for booking an appointment request! We will contact you within 24 hours to confirm your quote.")
      e.currentTarget.reset()
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="site-page contact-page min-h-screen bg-gradient-to-b from-[#0f1729] to-[#1a2847]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-cyan-500/20 bg-[#0f1729]/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="/" className="flex items-center gap-2 hover:opacity-80 transition">
              <img src="/logo.svg" alt="Bin Drive Shine logo" className="site-logo size-9 object-contain" />
              <span className="text-white font-bold text-sm sm:text-base">bin.drive.shine</span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="/" className="text-white hover:text-cyan-400 transition font-medium">
                Home
              </a>
              <a href="/work" className="text-white hover:text-cyan-400 transition font-medium">
                Work
              </a>
              <a href="/contact" className="text-cyan-400 hover:text-cyan-300 transition font-medium">
                Contact
              </a>
            </div>

            <div className="ml-auto flex items-center gap-2 md:ml-0">
              <ThemeToggle />

              {/* Mobile Menu Button */}
              <button
                className="md:hidden text-white hover:text-cyan-400 transition"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 flex flex-col gap-4 animate-fade-in">
              <a href="/" className="text-white hover:text-cyan-400 transition">
                Home
              </a>
              <a href="/work" className="text-white hover:text-cyan-400 transition">
                Work
              </a>
              <a href="/contact" className="text-cyan-400 hover:text-cyan-300 transition">
                Contact
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 text-center ${isVisible ? "animate-slide-up" : "opacity-0"}`}
      >
        <div className="inline-block px-4 py-2 border border-cyan-500/50 rounded-full mb-6 bg-cyan-500/10">
          <span className="text-cyan-400 text-sm font-semibold">Appointments Available</span>
        </div>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
          Get a Cleaning
          <br />
          <span className="text-cyan-400">Quote</span>
        </h1>
        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
          Trash bin cleaning typically costs $25–$40. For other cleaning jobs, book an appointment and we&apos;ll assess the selected job on-site and provide a free quote before work begins. You can decide whether you&apos;d like to proceed.
        </p>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12">
          {/* Quote Form */}
          <div
            className={`p-6 md:p-8 rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 to-transparent ${isVisible ? "animate-slide-up" : "opacity-0"}`}
          >
            <h2 className="text-2xl font-bold text-white mb-2">Book an Appointment</h2>
            <p className="text-gray-400 mb-6">Trash bin cleaning is $25–$40. Other cleaning jobs are quoted on-site after we assess the work. Book an appointment to receive a free quote before deciding whether to proceed.</p>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white font-medium mb-2 text-sm md:text-base">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your name"
                    required
                    className="w-full px-4 py-2 bg-gray-800/50 border border-cyan-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition text-sm md:text-base"
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2 text-sm md:text-base">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="(470) 779-8426"
                    required
                    className="w-full px-4 py-2 bg-gray-800/50 border border-cyan-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition text-sm md:text-base"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white font-medium mb-2 text-sm md:text-base">Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-2 bg-gray-800/50 border border-cyan-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition text-sm md:text-base"
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2 text-sm md:text-base">Service Address *</label>
                <textarea
                  name="address"
                  placeholder="Enter your service address"
                  required
                  rows={3}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-cyan-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition text-sm md:text-base"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-white font-medium mb-2 text-sm md:text-base">What cleaning service do you need? *</label>
                <textarea
                  id="service"
                  name="service"
                  placeholder="Describe the trash bin cleaning or other cleaning job"
                  required
                  rows={3}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-cyan-500/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition text-sm md:text-base"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white font-medium mb-2 text-sm md:text-base">Preferred Day *</label>
                  <select
                    name="day"
                    required
                    value={selectedDay}
                    onChange={(e) => setSelectedDay(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-cyan-500/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 transition text-sm md:text-base"
                  >
                    <option value="">Select a day</option>
                    <option value="Monday">Monday</option>
                    <option value="Tuesday">Tuesday</option>
                    <option value="Wednesday">Wednesday</option>
                    <option value="Thursday">Thursday</option>
                    <option value="Friday">Friday</option>
                    <option value="Saturday">Saturday</option>
                    <option value="Sunday" disabled>Sunday (Closed)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white font-medium mb-2 text-sm md:text-base">Preferred Time *</label>
                  <select
                    name="time"
                    required
                    disabled={!selectedDay}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-cyan-500/20 rounded-lg text-white focus:outline-none focus:border-cyan-400 transition text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">Select a time</option>
                    {availableTimes.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-bold rounded-lg transition transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Requesting Appointment..." : "Book for a Free Quote"}
              </button>
            </form>
          </div>

          {/* Info Cards */}
          <div className="space-y-6">
            {/* How It Works Card */}
            <div
              className={`p-6 md:p-8 rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-transparent ${isVisible ? "animate-slide-up animate-delay-1" : "opacity-0"}`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                  🔧
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white">How It Works</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Choose an appointment day and time that works for you",
                  "Our team will contact you within 24 hours to confirm",
                  "Trash bin cleaning typically costs $25–$40",
                  "Other cleaning services are quoted on-site",
                  "We assess your selected job and provide a free quote",
                  "Decide whether you want to proceed after the quote",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
                    <span className="text-cyan-400 mt-1 flex-shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing Information Card */}
            <div
              className={`p-6 md:p-8 rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-transparent ${isVisible ? "animate-slide-up animate-delay-2" : "opacity-0"}`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                  💯
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white">Pricing &amp; Free Quotes</h3>
              </div>
              <p className="text-gray-400 mb-4 text-sm md:text-base">
                Trash bin cleaning typically costs $25–$40. Other cleaning services are quoted on-site: after you book, we&apos;ll assess the selected job and give you a free quote before starting. You&apos;re free to decide whether to go ahead.
              </p>
              <ul className="space-y-3">
                {[
                  "Trash bin cleaning: $25–$40",
                  "Other cleaning services quoted on-site",
                  "Free quote after booking an appointment",
                  "No obligation to proceed after the quote",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-cyan-400 text-sm md:text-base">
                    <Check size={18} className="flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Information Section */}
        <div
          className={`rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 to-transparent p-6 md:p-12 mb-12 ${isVisible ? "animate-slide-up animate-delay-3" : "opacity-0"}`}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-2">Contact Information</h2>
          <p className="text-gray-400 text-center mb-8 md:mb-12 text-sm md:text-base">
            Have questions? Need immediate assistance? Reach out to us directly.
          </p>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-12">
            {/* Phone */}
            <div className="text-center">
              <div className="w-16 h-16 bg-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-4 hover:scale-110 transition">
                <Phone size={32} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Phone</h3>
              <a href="tel:470-779-8426" className="text-cyan-400 font-semibold mb-1 hover:text-cyan-300 transition">
                470-779-8426
              </a>
              <p className="text-gray-400 text-sm">Available 7 days a week</p>
            </div>

            {/* Text Message */}
            <div className="text-center">
              <div className="w-16 h-16 bg-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-4 hover:scale-110 transition">
                <MessageSquare size={32} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Text Message</h3>
              <a href="sms:470-779-8426" className="text-cyan-400 font-semibold mb-1 hover:text-cyan-300 transition">
                470-779-8426
              </a>
              <p className="text-gray-400 text-sm">Quick responses guaranteed</p>
            </div>

            {/* Service Area */}
            <div className="text-center">
              <div className="w-16 h-16 bg-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-4 hover:scale-110 transition">
                <MapPin size={32} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Service Area</h3>
              <p className="text-cyan-400 font-semibold mb-1">Suwanee, GA</p>
              <p className="text-gray-400 text-sm">& surrounding areas</p>
            </div>
          </div>

          {/* Hours and Response Times */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border-t border-cyan-500/20 pt-8">
              <h3 className="text-lg font-bold text-white mb-4">Business Hours</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Monday - Friday:</span>
                  <span className="text-cyan-400">2:00 PM &amp; 6:30 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Saturday:</span>
                  <span className="text-cyan-400">11:00 AM &amp; 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Sunday:</span>
                  <span className="text-cyan-400">Closed</span>
                </div>
              </div>
            </div>

            <div className="border-t border-cyan-500/20 pt-8">
              <h3 className="text-lg font-bold text-white mb-4">Response Times</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Phone Calls:</span>
                  <span className="text-cyan-400">Immediate</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Text Messages:</span>
                  <span className="text-cyan-400">Within 1 hour</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Quote Requests:</span>
                  <span className="text-cyan-400">Within 24 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div
          className={`rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 to-transparent p-6 md:p-12 text-center ${isVisible ? "animate-slide-up animate-delay-4" : "opacity-0"}`}
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">Why Choose Our Service?</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">50+</div>
              <p className="text-gray-400 text-sm md:text-base">Happy Customers</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">5★</div>
              <p className="text-gray-400 text-sm md:text-base">Average Rating</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">100%</div>
              <p className="text-gray-400 text-sm md:text-base">Satisfaction</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">24hr</div>
              <p className="text-gray-400 text-sm md:text-base">Response Time</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <div className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 rounded-full hover:bg-cyan-500/30 transition">
              <span className="text-cyan-400 text-xs md:text-sm font-medium">⚡ Fast Service</span>
            </div>
            <div className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 rounded-full hover:bg-cyan-500/30 transition">
              <span className="text-cyan-400 text-xs md:text-sm font-medium">💰 Affordable</span>
            </div>
            <div className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 rounded-full hover:bg-cyan-500/30 transition">
              <span className="text-cyan-400 text-xs md:text-sm font-medium">🌱 Eco-Friendly</span>
            </div>
            <div className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 rounded-full hover:bg-cyan-500/30 transition">
              <span className="text-cyan-400 text-xs md:text-sm font-medium">🛡️ Insured</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-cyan-500/10 bg-[#0a0f1a] py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <img src="/logo.svg" alt="Bin Drive Shine logo" className="site-logo size-9 object-contain" />
              <span className="text-white font-bold text-sm sm:text-base">bin.drive.shine</span>
            </div>
            <p className="text-gray-400 text-xs md:text-sm text-center">© 2025 Bin Drive Shine. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="/" className="text-gray-400 hover:text-cyan-400 transition text-xs md:text-sm">
                Home
              </a>
              <a href="/work" className="text-gray-400 hover:text-cyan-400 transition text-xs md:text-sm">
                Work
              </a>
              <a href="/contact" className="text-gray-400 hover:text-cyan-400 transition text-xs md:text-sm">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
