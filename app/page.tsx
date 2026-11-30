"use client"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { useState, useEffect } from "react"

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const services = [
    {
      icon: "🧼",
      title: "Deep Sanitization",
      description:
        "Complete disinfection using hospital-grade products that eliminate 99.9% of bacteria, viruses, and harmful microorganisms.",
      features: ["Hospital-grade disinfectants", "99.9% bacteria elimination", "Odor neutralization"],
    },
    {
      icon: "💦",
      title: "Pressure Washing",
      description:
        "High-pressure cleaning system removes stubborn stains and buildup from all surfaces of your trash bins.",
      features: ["High-pressure cleaning", "Stain removal", "Grease elimination"],
    },
    {
      icon: "🌿",
      title: "Eco-Friendly Treatment",
      description: "Environmentally safe products that are tough on dirt but gentle on your family and the planet.",
      features: ["Biodegradable products", "Family-safe formulas", "Environmental protection"],
    },
    {
      icon: "🌬️",
      title: "Deodorizing",
      description:
        "Advanced odor elimination technology that neutralizes unpleasant smells at the molecular level for long-lasting freshness.",
      features: ["Molecular odor elimination", "Long-lasting freshness", "Pleasant application"],
    },
    {
      icon: "📅",
      title: "Flexible Scheduling",
      description:
        "Convenient scheduling options including one-time, monthly, or quarterly service plans that fit your lifestyle.",
      features: ["One-time cleaning", "Monthly maintenance", "Quarterly deep clean"],
    },
    {
      icon: "🛡️",
      title: "Protective Coating",
      description:
        "Optional protective coating application that makes subsequent cleanings easier and prevents stains and odor buildup.",
      features: ["Stain resistance", "Easier maintenance", "Extended cleanliness"],
    },
  ]

  const coverage = [
    {
      image: "/images/suwanee-service-area.png",
      name: "Suwanee, Georgia",
      alt: "A leafy suburban town-center street",
    },
    {
      image: "/images/johns-creek-ga.jpg",
      name: "Johns Creek, Georgia",
      alt: "Johns Creek City Hall in Johns Creek, Georgia",
    },
    {
      image: "/images/duluth-ga.jpg",
      name: "Duluth, Georgia",
      alt: "Downtown Duluth, Georgia",
    },
    {
      image: "/images/cumming-ga.jpg",
      name: "Cumming, Georgia",
      alt: "Cumming City Hall in Cumming, Georgia",
    },
  ]

  const processSteps = [
    {
      number: "1",
      title: "Book Service",
      description: "Call or text us to schedule your trash bin cleaning service at your convenience.",
    },
    {
      number: "2",
      title: "We Arrive",
      description: "Our professional team arrives with all equipment and premium cleaning supplies.",
    },
    {
      number: "3",
      title: "Deep Clean",
      description: "High-pressure washing removes all dirt, grime, and buildup from your trash bins.",
    },
    {
      number: "4",
      title: "Sanitize",
      description: "Hospital-grade disinfectants eliminate viruses, bacteria, and harmful microorganisms.",
    },
    {
      number: "5",
      title: "Completion",
      description: "No more unpleasant odors drifting from your yard. Your bins are perfectly clean.",
    },
  ]

  return (
    <div className="site-page home-page min-h-screen bg-gradient-to-b from-[#0f1729] to-[#1a2847]">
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
              <a href="/work" className="text-white hover:text-cyan-400 transition">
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
      <section className="home-hero max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className={`home-hero-copy ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
            <div className="inline-block px-4 py-2 border border-cyan-500/50 rounded-full mb-6 bg-cyan-500/10">
              <span className="text-cyan-400 text-sm font-semibold">★ Premium Cleaning Service</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              Professional
              <br />
              <span className="text-cyan-400">Trash Bin Cleaning</span>
            </h1>
            <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed">
              Transform your dirty, smelly bins into spotless, sanitized containers. We bring all equipment and
              supplies—you just provide the water. Serving Suwanee, GA with eco-friendly, professional cleaning
              services.
            </p>

            {/* Feature Badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              <div className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 rounded-lg hover:bg-cyan-500/30 transition">
                <span className="text-cyan-400 text-sm font-medium">⚡ Fast Service</span>
              </div>
              <div className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 rounded-lg hover:bg-cyan-500/30 transition">
                <span className="text-cyan-400 text-sm font-medium">💰 Affordable</span>
              </div>
              <div className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 rounded-lg hover:bg-cyan-500/30 transition">
                <span className="text-cyan-400 text-sm font-medium">🌱 Eco-Friendly</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="tel:470-779-8426"
                className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition transform hover:scale-105 active:scale-95 w-full sm:w-auto text-center"
              >
                📞 Book Now: 470-779-8426
              </a>
              <a
                href="/contact"
                className="px-6 py-3 border border-cyan-500/50 hover:bg-cyan-500/10 text-white font-semibold rounded-lg transition transform hover:scale-105 active:scale-95 w-full sm:w-auto text-center"
              >
                Learn More
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-col sm:flex-row gap-8">
              <div className="animate-slide-up animate-delay-1">
                <div className="text-3xl md:text-4xl font-bold text-cyan-400">50+</div>
                <div className="text-gray-400 text-sm">Happy Customers</div>
              </div>
              <div className="animate-slide-up animate-delay-2">
                <div className="text-3xl md:text-4xl font-bold text-cyan-400">5★</div>
                <div className="text-gray-400 text-sm">Average Rating</div>
              </div>
              <div className="animate-slide-up animate-delay-3">
                <div className="text-3xl md:text-4xl font-bold text-cyan-400">100%</div>
                <div className="text-gray-400 text-sm">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className={`home-hero-visual relative min-h-[360px] md:min-h-[560px] overflow-hidden rounded-[2rem] ${isVisible ? "animate-slide-in" : "opacity-0"}`}>
            <img
              src="/images/bin-cleaning-hero.png"
              alt="Professional cleaning a residential trash bin"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="hero-image-caption absolute inset-x-0 bottom-0 p-6 md:p-10">
              <h3 className="text-xl md:text-2xl font-bold text-white">Professional Trash Bin Cleaning</h3>
              <p className="mt-2 text-white/85">Pristine Results Every Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Bring Section */}
      <section className="py-16 md:py-20 border-t border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-block px-4 py-2 border border-cyan-500/50 rounded-full mb-4 bg-cyan-500/10">
              <span className="text-cyan-400 text-sm font-semibold">Simple Process</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              We Bring Everything
              <br />
              <span className="text-cyan-400">You Provide the Water</span>
            </h2>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
              Making trash bin cleaning simple and convenient for you
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* We Bring Card */}
            <div
              className={`p-8 rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 to-transparent hover:border-cyan-400/50 transition transform hover:scale-105 hover:-translate-y-1 ${isVisible ? "animate-slide-up" : "opacity-0"}`}
            >
              <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center mb-4 text-2xl">🚚</div>
              <h3 className="text-2xl font-bold text-white mb-6">We Bring</h3>
              <ul className="space-y-4">
                {[
                  "Professional equipment",
                  "Premium cleaning solutions",
                  "Hospital-grade disinfectants",
                  "Protective coatings",
                  "All supplies you need",
                ].map((item, idx) => (
                  <li key={idx} className="text-gray-300 flex items-center gap-3">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* You Provide Card */}
            <div
              className={`p-8 rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 to-transparent hover:border-cyan-400/50 transition transform hover:scale-105 hover:-translate-y-1 ${isVisible ? "animate-slide-up animate-delay-1" : "opacity-0"}`}
            >
              <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center mb-4 text-2xl">💧</div>
              <h3 className="text-2xl font-bold text-white mb-6">You Provide</h3>
              <ul className="space-y-4">
                {["Water access"].map((item, idx) => (
                  <li key={idx} className="text-gray-300 flex items-center gap-3">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-cyan-400 text-lg font-semibold mt-8 pt-6 border-t border-cyan-500/30">
                That's all we need—isn't that easy?
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-20 border-t border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-block px-4 py-2 border border-cyan-500/50 rounded-full mb-4 bg-cyan-500/10">
              <span className="text-cyan-400 text-sm font-semibold">Our Services</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Complete Trash Bin
              <br />
              <span className="text-cyan-400">Cleaning Solutions</span>
            </h2>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
              Professional cleaning services that eliminate odors, bacteria, and grime from your trash bins
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 to-transparent hover:border-cyan-400/50 transition transform hover:scale-105 hover:-translate-y-1 group ${
                  isVisible ? "animate-slide-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center mb-4 text-2xl group-hover:scale-110 transition">
                  {service.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-cyan-400 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Coverage Area */}
      <section className="py-16 md:py-20 border-t border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 to-transparent p-6 md:p-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white text-center mb-2">
              Service Coverage Area
            </h2>
            <p className="text-gray-400 text-center mb-8 md:mb-12">
              Proudly serving Suwanee and surrounding communities
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {coverage.map((location, index) => (
                <div
                  key={index}
                  className={`group cursor-pointer ${isVisible ? "animate-slide-up" : "opacity-0"}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-40 md:h-48 rounded-lg overflow-hidden mb-4 border border-cyan-500/20 group-hover:border-cyan-400 transition">
                    <img
                      src={location.image || "/placeholder.svg"}
                      alt={location.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-white text-center">{location.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-20 border-t border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-block px-4 py-2 border border-cyan-500/50 rounded-full mb-4 bg-cyan-500/10">
              <span className="text-cyan-400 text-sm font-semibold">Our Process</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Simple & Effective
              <br />
              <span className="text-cyan-400">Cleaning Process</span>
            </h2>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
              Our proven 5-step process ensures your trash bins are thoroughly cleaned and sanitized
            </p>
          </div>

          {/* Process Steps */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 overflow-x-auto pb-4 md:pb-0">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className={`flex flex-col items-center min-w-max md:min-w-0 flex-1 ${isVisible ? "animate-slide-up" : "opacity-0"}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-full flex items-center justify-center mb-4 text-2xl font-bold text-white hover:scale-110 transition flex-shrink-0">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-white text-center mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm text-center max-w-xs">{step.description}</p>
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block w-12 h-1 bg-gradient-to-r from-cyan-500 to-transparent mt-8 mx-4"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 border-t border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Trash Bins?
          </h2>
          <p className="text-gray-400 text-base md:text-lg mb-8">
              Trash bin cleaning typically costs $25–$40. Other cleaning jobs are quoted on-site: book an appointment and we&apos;ll assess the selected job and give you a free quote before work begins.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition transform hover:scale-105 active:scale-95"
          >
            Book an Appointment
          </a>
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
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition text-xs md:text-sm">
                Privacy
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition text-xs md:text-sm">
                Terms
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
