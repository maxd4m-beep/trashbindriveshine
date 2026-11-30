"use client"
import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Work() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const portfolioItems = [
    {
      category: "Professional Work",
      title: "Trash Bin Deep Sanitization",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/B6CC8C99-07D5-457B-B409-1B1EE933AF90-nurOz9ZiufVzUX5zwtEwMxdsczUmIk.mov",
      isVideo: true,
      description: "Professional deep cleaning and sanitization of trash bins using hospital-grade equipment",
    },
    {
      category: "Professional Work",
      title: "Clean Bin Results",
      image: "/images/IMG_1592.jpg",
      isVideo: false,
      description: "Sparkling clean and sanitized trash bins ready for service",
    },
    {
      category: "Team in Action",
      title: "Live Cleaning Process",
      image: "/images/IMG_1596.jpg",
      isVideo: false,
      description: "Our professional team providing top-quality cleaning services on-site",
    },
    {
      category: "Recent Projects",
      title: "Driveway Transformation",
      image: "/images/IMG_1591.jpg",
      isVideo: false,
      description: "Professional exterior surface cleaning showcasing our comprehensive services",
    },
    {
      category: "Recent Projects",
      title: "Deep Clean Results",
      image: "/images/IMG_1594.jpg",
      isVideo: false,
      description: "Another successful completion showing our commitment to quality",
    },
    {
      category: "Professional Equipment",
      title: "Sanitized & Ready",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3B235FE1-1B86-4690-A966-6443F7C6A8F6-eTnGDcDeuXs4AgG55tJw25JnwU28GY.mov",
      isVideo: true,
      description: "Final results after complete sanitization and deep cleaning process",
    },
  ]

  return (
    <div className="site-page work-page min-h-screen bg-gradient-to-b from-[#0f1729] to-[#1a2847]">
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
              <a href="/work" className="text-cyan-400 hover:text-cyan-300 transition font-medium">
                Work
              </a>
              <a href="/contact" className="text-white hover:text-cyan-400 transition font-medium">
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
              <a href="/work" className="text-cyan-400 hover:text-cyan-300 transition">
                Work
              </a>
              <a href="/contact" className="text-white hover:text-cyan-400 transition">
                Contact
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 text-center ${isVisible ? "animate-slide-up" : "opacity-0"}`}
      >
        <div className="inline-block px-4 py-2 border border-cyan-500/50 rounded-full mb-6 bg-cyan-500/10">
          <span className="text-cyan-400 text-sm font-semibold">📸 Our Work</span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight text-balance">
          Professional Cleaning
          <br />
          <span className="text-cyan-400">Results You Can Trust</span>
        </h1>
        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
          See the quality of work we deliver. From sanitization to deep cleaning, we transform dirty surfaces into
          pristine condition.
        </p>
      </section>

      {/* Portfolio Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className={`${isVisible ? "animate-slide-up" : "opacity-0"}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 to-transparent overflow-hidden hover:border-cyan-400/50 transition group h-full flex flex-col">
                {/* Single Image/Video Layout */}
                <div className="relative overflow-hidden h-64 md:h-72 bg-black/50">
                  {item.isVideo ? (
                    <video
                      src={item.image}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      loading="lazy"
                    />
                  )}
                </div>

                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <div className="inline-block px-3 py-1 bg-cyan-500/20 border border-cyan-500/50 rounded-full mb-3 w-fit">
                    <span className="text-cyan-400 text-xs md:text-sm font-medium">{item.category}</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm md:text-base">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Gallery Text */}
      <section className="py-12 md:py-16 border-t border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block px-4 py-2 border border-cyan-500/50 rounded-full mb-6 bg-cyan-500/10">
            <span className="text-cyan-400 text-sm font-semibold">✨ Our Services</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 text-balance">
            Professional Results for Every Type of Cleaning
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-3xl mx-auto mb-12">
            Whether it's deep sanitization, pressure washing, deodorizing, or protective coating, we have the expertise
            to transform your trash bins.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Deep Sanitization",
                description: "Hospital-grade disinfection eliminating 99.9% of bacteria and viruses",
                icon: "🧼",
              },
              {
                title: "Pressure Washing",
                description: "High-pressure systems removing stubborn stains and buildup",
                icon: "💦",
              },
              {
                title: "Deodorizing",
                description: "Advanced odor elimination at the molecular level",
                icon: "🌬️",
              },
              {
                title: "Eco-Friendly Treatment",
                description: "Safe products that protect your family and the environment",
                icon: "🌿",
              },
              {
                title: "Protective Coating",
                description: "Optional coating for easier maintenance and longer cleanliness",
                icon: "🛡️",
              },
              {
                title: "Flexible Scheduling",
                description: "One-time or recurring service plans to fit your needs",
                icon: "📅",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 to-transparent hover:border-cyan-400/50 transition transform hover:scale-105 hover:-translate-y-1 ${
                  isVisible ? "animate-slide-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${(idx + 4) * 0.1}s` }}
              >
                <div className="text-4xl mb-3" aria-hidden="true">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 border-t border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">Ready for Your Transformation?</h2>
          <p className="text-gray-400 text-base md:text-lg mb-8">
            Trash bin cleaning typically costs $25–$40. Other cleaning jobs are quoted on-site after you book an appointment and we assess the selected job.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:470-779-8426"
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition transform hover:scale-105 active:scale-95"
            >
              📞 Call Now
            </a>
            <a
              href="/contact"
              className="px-6 py-3 border border-cyan-500/50 hover:bg-cyan-500/10 text-white font-semibold rounded-lg transition transform hover:scale-105 active:scale-95"
            >
              Book an Appointment
            </a>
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
            <p className="text-gray-400 text-xs md:text-sm text-center">
              © 2025 Professional Trash Bin Cleaning. All rights reserved.
            </p>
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
