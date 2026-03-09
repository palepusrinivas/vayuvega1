import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import confidentPilot from '../assest/confident-pilot-smiling-front-big-plane.webp'
import happyPilot from '../assest/happy-confident-caucasian-pilot-airplane-salon.webp'
import femalePilot from '../assest/female-airliner-uniform-flying-airplane-with-cockpit-command-buttons-cabin-dashboard-pushing-engine-radar-switch-control-panel-board-fly-jet-with-traffic-navigation.webp'
import studentImage from '../assest/student.avif'
import pplImage from '../assest/ppl.jpg'
import cplImage from '../assest/cpl.jpg'
import video1 from '../assest/veguvegavideo2.mp4'
import video2 from '../assest/vagu2.mov'
import video3 from '../assest/student video.mp4'
import InstagramEmbed from './InstagramEmbed'



const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isVisible, setIsVisible] = useState({})
  const [scrollY, setScrollY] = useState(0)
  const [animatedStats, setAnimatedStats] = useState({
    pilots: 0,
    by2030: 0,
    salary: 0,
    airlines: 0
  })
  
  const heroRef = useRef(null)
  const statsRef = useRef(null)
  const journeyRef = useRef(null)
  const instagramRef = useRef(null)

  const slides = [
    {
      title: "Your Career in the Sky Starts Here",
      subtitle: "DGCA-approved professional pilot training",
      video: video1,
      cta: "Start Your Pilot Journey"
    },
    {
      title: "DGCA-Approved Training Programs",
      subtitle: "Meet global standards and prepare for a safe, Successful flying carrerf with Vayu Vega.",
      video: video2,
      cta: "Start Your Pilot Journey"
    },
     {
      title: "Your Dream, Our Mission",
      subtitle: "From classroom to cockpit-Vayu Vega Guides your everystep of the way.",
      video: video3,
      cta: "Start Your Pilot Journey"
    }

  ]

  // Auto-slide carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
        setIsTransitioning(false)
      }, 500)
    }, 6000)
    return () => clearInterval(timer)
  }, [slides.length])

  // Ensure videos play when slide changes
  useEffect(() => {
    const videos = document.querySelectorAll('video')
    videos.forEach((video, index) => {
      if (index === currentSlide) {
        video.play().catch(() => {
          // Handle autoplay restrictions silently
        })
      } else {
        video.pause()
      }
    })
  }, [currentSlide])

  // Scroll position for parallax
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    }

    // Capture ref values at the start of the effect
    const heroElement = heroRef.current
    const statsElement = statsRef.current
    const journeyElement = journeyRef.current
    const instagramElement = instagramRef.current

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: true
          }))

          // Trigger stats animation
          if (entry.target.id === 'stats' && !animatedStats.pilots) {
            animateStats()
          }
        }
      })
    }, observerOptions)

    // Observe all sections
    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => {
      observer.observe(section)
    })

    const animateStats = () => {
      const duration = 2000
      const steps = 60
      const increment = duration / steps
      let currentStep = 0

      const statsTargets = {
        pilots: 30000,
        by2030: 10900,
        salary: 25,
        airlines: 15
      }

      const interval = setInterval(() => {
        currentStep++
        const progress = currentStep / steps

        setAnimatedStats({
          pilots: Math.floor(statsTargets.pilots * progress),
          by2030: Math.floor(statsTargets.by2030 * progress),
          salary: Math.floor(statsTargets.salary * progress),
          airlines: Math.floor(statsTargets.airlines * progress)
        })

        if (currentStep >= steps) {
          clearInterval(interval)
          setAnimatedStats(statsTargets)
        }
      }, increment)
    }

    if (heroElement) observer.observe(heroElement)
    if (statsElement) observer.observe(statsElement)
    if (journeyElement) observer.observe(journeyElement)
    if (instagramElement) observer.observe(instagramElement)

    // Observe all sections for animations
    const allSections = document.querySelectorAll('section')
    allSections.forEach((section) => {
      if (!section.id) {
        section.id = `section-${Math.random().toString(36).substr(2, 9)}`
      }
      observer.observe(section)
    })

    return () => {
      if (heroElement) observer.unobserve(heroElement)
      if (statsElement) observer.unobserve(statsElement)
      if (journeyElement) observer.unobserve(journeyElement)
      if (instagramElement) observer.unobserve(instagramElement)
      allSections.forEach((section) => observer.unobserve(section))
    }
  }, [animatedStats.pilots])

  const goToSlide = (index) => {
    if (index === currentSlide) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlide(index)
      setIsTransitioning(false)
    }, 500)
  }

  const nextSlide = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
      setIsTransitioning(false)
    }, 500)
  }

  const prevSlide = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
      setIsTransitioning(false)
    }, 500)
  }

  return (
    <div className="pt-20 overflow-hidden bg-white">
      {/* 1️⃣ HERO SECTION - World-Class Aviation Brand */}
      <section
        ref={heroRef}
        id="hero"
        className="relative h-screen min-h-[100vh] overflow-hidden bg-gradient-to-br from-slate-950 via-brand-primary-950 via-brand-secondary-900 to-slate-950"
      >
        {/* Background Video Carousel */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-2000 ease-out ${
              index === currentSlide
                ? 'opacity-100 z-10 scale-100'
                : 'opacity-0 z-0 scale-105 pointer-events-none'
            }`}
          >
            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                transform: index === currentSlide
                  ? `translateY(${scrollY * 0.05}px) scale(1.01)`
                  : 'scale(1.05)',
                transition: 'transform 0.1s ease-out'
              }}
            >
              {slide.video && (
                <video
                  key={`video-${index}`}
                  src={slide.video}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  style={{
                    filter: 'brightness(0.85) contrast(1.1)',
                  }}
                  onLoadedData={(e) => {
                    // Ensure video plays when loaded
                    if (index === currentSlide) {
                      e.target.play().catch(() => {
                        // Handle autoplay restrictions
                      })
                    }
                  }}
                />
              )}
            </div>

            {/* Premium gradient overlay - subtle for video visibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-brand-secondary-500/8 via-transparent to-brand-primary-500/8"></div>
          </div>
        ))}

        {/* Trust Indicators Bar - Global Aviation Brand Standard */}
        <div className="absolute top-0 left-0 right-0 z-30 bg-black/50 backdrop-blur-2xl border-b border-white/20 shadow-2xl">
          <div className="container mx-auto px-6 py-5">
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 text-white text-xs font-normal tracking-wide uppercase">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/70 ring-2 ring-green-400/30"></div>
                <span>DGCA Approved</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-brand-secondary-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>100% Placement Support</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-brand-secondary-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                </svg>
                <span>Industry Standards</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-brand-secondary-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
                <span>Expert Instructors</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - World-Class Aviation Typography */}
        <div className="relative z-20 h-full flex flex-col justify-center items-center px-6 md:px-12 pt-40 pb-24">
          <div className="max-w-7xl mx-auto text-center">
            {/* Dynamic Title - Professional & Concise */}
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`transition-all duration-1500 ease-out ${
                  index === currentSlide && !isTransitioning
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8 pointer-events-none absolute inset-0'
                }`}
              >
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight mb-3 tracking-tight drop-shadow-2xl">
                  {slide.title}
                </h1>
                <p className="text-sm md:text-base lg:text-lg text-white/90 font-normal max-w-3xl mx-auto leading-relaxed mb-8 drop-shadow-lg">
                  {slide.subtitle}
                </p>
              </div>
            ))}

            {/* Premium CTAs - High-Conversion Design */}
            <div className="flex justify-center mb-12 sm:mb-16 px-4">
              <Link
                to="/ContactUs"
                className="group w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-brand-primary-600 via-brand-primary-700 to-brand-secondary-600 text-white font-normal text-sm sm:text-base rounded-xl hover:from-brand-primary-700 hover:via-brand-primary-800 hover:to-brand-secondary-700 transition-all duration-300 shadow-xl hover:shadow-brand-secondary-500/50 hover:scale-105 hover:-translate-y-1 transform text-center"
              >
                <span className="flex items-center justify-center gap-3 sm:gap-4">
                  {slides[currentSlide]?.cta || "Start Your Pilot Journey"}
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
            </div>

            {/* Slide Indicators - Premium Design */}
            <div className="flex space-x-3 justify-center">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`rounded-full transition-all duration-500 ${
                    index === currentSlide
                      ? 'w-12 h-2 bg-white shadow-lg'
                      : 'w-2 h-2 bg-white/50 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Arrows - Premium */}
        <button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-4 rounded-full transition-all duration-300 z-30 shadow-xl hover:scale-110 transform border border-white/20"
          aria-label="Previous slide"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-4 rounded-full transition-all duration-300 z-30 shadow-xl hover:scale-110 transform border border-white/20"
          aria-label="Next slide"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </section>

      {/* 2️⃣ WHY BECOME A PILOT - Global Aviation Career Aspiration */}
      <section id="pathway" className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-white via-brand-secondary-50/30 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">
                Why Become a Pilot?
              </h2>
              <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed font-normal">
                A career that offers prestige, opportunity, and unparalleled growth
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10">
              {[
                {
                  icon: '💰',
                  title: 'High Salary Career',
                  description: 'Commercial pilots earn lakhs annually with excellent benefits and global opportunities.',
                  color: 'from-brand-primary-500 to-brand-primary-700'
                },
                {
                  icon: '🌍',
                  title: 'Global Opportunities',
                  description: 'Aviation is a universal profession. Fly anywhere in the world with recognized certifications.',
                  color: 'from-brand-secondary-500 to-brand-secondary-700'
                },
                {
                  icon: '👔',
                  title: 'Prestigious Profession',
                  description: 'Join an elite profession respected worldwide. Command respect and admiration.',
                  color: 'from-brand-primary-600 to-brand-primary-800'
                },
                {
                  icon: '📈',
                  title: 'Industry Demand',
                  description: '30,000+ pilots needed by 2035. Secure your future in a rapidly growing industry.',
                  color: 'from-brand-secondary-600 to-brand-secondary-800'
                }
              ].map((reason, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:scale-[1.02] border-2 border-slate-100 hover:border-brand-primary-400 group ${
                    isVisible.pathway ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{transitionDelay: `${index * 100}ms`}}
                >
                  <div className={`w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 bg-gradient-to-br ${reason.color} rounded-xl sm:rounded-2xl flex items-center justify-center text-3xl sm:text-4xl mb-4 sm:mb-5 md:mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    {reason.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 sm:mb-4 leading-tight group-hover:text-brand-primary-600 transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base group-hover:text-slate-700 transition-colors duration-300 text-justify">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ VAYU VEGA ADVANTAGE - Global Training Excellence */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-slate-50 via-brand-secondary-50/40 to-brand-primary-50">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">
                Why Choose Vayu Vega?
              </h2>
              <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed font-normal">
                What sets us apart in pilot training excellence
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                {
                  icon: '👨‍✈️',
                  title: 'Learn from Active Licensed Pilots',
                  description: 'Our instructors are current commercial pilots with thousands of flight hours. Learn from real-world experience, not just textbooks.',
                  highlight: true
                },
                {
                  icon: '👥',
                  title: 'Small Batch Training (Max 10)',
                  description: 'Personalized attention ensures you master every skill. No overcrowded classes — quality over quantity.',
                  highlight: false
                },
                {
                  icon: '✈️',
                  title: 'Airline-Focused Training Approach',
                  description: 'Our curriculum mirrors airline training standards. Graduate ready for your first commercial flight.',
                  highlight: true
                },
                {
                  icon: '📋',
                  title: 'DGCA-Aligned Curriculum',
                  description: 'Every module meets DGCA requirements. No surprises — you\'ll be fully prepared for certification.',
                  highlight: false
                }
              ].map((advantage, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-3xl p-12 shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:scale-[1.02] group cursor-pointer border-2 border-slate-200 hover:border-brand-primary-500 hover:ring-4 hover:ring-brand-primary-500/20 ${
                    isVisible.pathway ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{transitionDelay: `${index * 150}ms`}}
                >
                  <div className="flex items-start gap-10">
                    <div className="w-20 h-20 bg-gradient-to-br from-brand-secondary-500 via-brand-secondary-600 to-brand-primary-600 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 shadow-md group-hover:shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      {advantage.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-900 mb-4 leading-tight group-hover:text-brand-primary-600 transition-colors duration-300">
                        {advantage.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed text-base group-hover:text-slate-700 transition-colors duration-300">
                        {advantage.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4️⃣ TRAINING PROGRAMS SNAPSHOT - Global Aviation Pathways */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-white via-brand-secondary-50/20 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">
                Training Programs
              </h2>
              <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed font-normal">
                Your pathway from student to commercial pilot
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  code: 'SPL',
                  title: 'Student Pilot License',
                  description: 'Your first step into aviation. Ground training and basic flight fundamentals.',
                  gradient: 'from-brand-primary-500 via-brand-primary-600 to-brand-secondary-600',
                  link: '/StudentPilotLicense'
                },
                {
                  code: 'PPL',
                  title: 'Private Pilot License',
                  description: 'Master solo flight operations. Build confidence and advanced flying skills.',
                  gradient: 'from-brand-secondary-500 via-brand-secondary-600 to-brand-primary-600',
                  link: '/PrivatePilotLicense'
                },
                {
                  code: 'CPL',
                  title: 'Commercial Pilot License',
                  description: 'Professional pilot certification. Ready for airline career opportunities.',
                  gradient: 'from-brand-primary-600 via-brand-secondary-600 to-brand-primary-700',
                  link: '/CommericalPilotLicense'
                }
              ].map((program, index) => (
                <Link
                  key={index}
                  to={program.link}
                  className={`group bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-5 hover:scale-[1.02] border-2 border-slate-100 hover:border-brand-primary-400 ${
                    isVisible.pathway ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{transitionDelay: `${index * 100}ms`}}
                >
                  <div className={`h-64 bg-gradient-to-br ${program.gradient} flex items-center justify-center relative overflow-hidden`}>
                    {program.code === 'SPL' ? (
                      <>
                        <img 
                          src={studentImage} 
                          alt="Student Pilot" 
                          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-7xl font-normal text-white/30 group-hover:scale-125 group-hover:rotate-12 transition-all duration-700">
                            {program.code}
                          </div>
                        </div>
                      </>
                    ) : program.code === 'PPL' ? (
                      <>
                        <img 
                          src={pplImage} 
                          alt="Private Pilot License" 
                          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-7xl font-normal text-white/30 group-hover:scale-125 group-hover:rotate-12 transition-all duration-700">
                            {program.code}
                          </div>
                        </div>
                      </>
                    ) : program.code === 'CPL' ? (
                      <>
                        <img 
                          src={cplImage} 
                          alt="Commercial Pilot License" 
                          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-7xl font-normal text-white/30 group-hover:scale-125 group-hover:rotate-12 transition-all duration-700">
                            {program.code}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-7xl font-normal text-white/20 group-hover:scale-125 group-hover:rotate-12 transition-all duration-700">
                          {program.code}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      </>
                    )}
                  </div>
                  <div className="p-10">
                    <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-brand-primary-600 transition-colors duration-300 leading-tight">
                      {program.title}
                    </h3>
                    <p className="text-slate-600 mb-8 leading-relaxed text-base group-hover:text-slate-700 transition-colors duration-300">
                      {program.description}
                    </p>
                    <div className="flex items-center text-brand-primary-600 font-normal text-base group-hover:gap-3 transition-all duration-300">
                      <span>Learn More</span>
                      <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ INDUSTRY DEMAND / FUTURE OF AVIATION - Global Growth Stats */}
      <section
        ref={statsRef}
        id="stats"
        className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-slate-900 via-brand-primary-900 via-brand-secondary-900 to-slate-900 text-white relative overflow-hidden"
      >
        {/* Premium gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-secondary-500/15 via-transparent to-brand-primary-500/15"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className={`text-center mb-12 transition-all duration-1000 ${
              isVisible.stats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 tracking-tight leading-tight">
                The Future of Aviation
              </h2>
              <p className="text-lg text-white/90 max-w-4xl mx-auto leading-relaxed font-normal">
                India's aviation industry is experiencing unprecedented growth
              </p>
            </div>

            <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 lg:gap-10 transition-all duration-1000 delay-300 ${
              isVisible.stats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              {[
                {
                  number: animatedStats.pilots,
                  suffix: '+',
                  label: 'Pilots Needed by 2035',
                  icon: '👨‍✈️'
                },
                {
                  number: animatedStats.by2030,
                  suffix: '+',
                  label: 'Pilots Needed by 2030',
                  icon: '📈'
                },
                {
                  number: animatedStats.salary,
                  suffix: 'L+',
                  label: 'Average Annual Salary (Lakhs)',
                  icon: '💰'
                },
                {
                  number: animatedStats.airlines,
                  suffix: '+',
                  label: 'Airlines Hiring',
                  icon: '✈️'
                }
              ].map((stat, index) => (
                <div
                  key={index}
                  className={`bg-white/15 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 text-center border-2 border-white/30 hover:bg-white/20 hover:border-white/50 transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 shadow-2xl group ${
                    isVisible.stats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{transitionDelay: `${index * 150}ms`}}
                >
                  <div className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-5 md:mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">{stat.icon}</div>
                  <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal text-white mb-2 sm:mb-3 leading-tight group-hover:text-brand-secondary-300 transition-colors duration-300">
                    {stat.number.toLocaleString()}{stat.suffix}
                  </div>
                  <div className="text-white/90 text-xs sm:text-sm font-normal leading-relaxed group-hover:text-white transition-colors duration-300">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6️⃣ TRAINING EXPERIENCE / FACILITIES - World-Class Infrastructure */}
      {/* <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-white via-brand-secondary-50/30 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">
                Training Experience
              </h2>
              <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed font-normal">
                World-class facilities designed for professional pilot training
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center mb-8 sm:mb-10 md:mb-12">
              <div className={`relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl group ${
                isVisible.pathway ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
              style={{transitionDelay: '200ms'}}
              >
                <img
                  src={student1Image}
                  alt="Training Experience"
                  className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[700px] object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/90 transition-all duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-10 lg:p-12 text-white">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 group-hover:translate-y-0 translate-y-2 transition-transform duration-300">Flight Simulator Training</h3>
                  <p className="text-white/95 text-sm sm:text-base leading-relaxed group-hover:text-white transition-colors duration-300">State-of-the-art simulators for realistic training scenarios</p>
                </div>
              </div>

              <div className={`space-y-8 sm:space-y-10 md:space-y-12 ${
                isVisible.pathway ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
              style={{transitionDelay: '400ms'}}
              >
                {[
                  { icon: '✈️', title: 'Modern Aircraft Fleet', description: 'Train on advanced aircraft equipped with modern avionics and safety systems.' },
                  { icon: '🛫', title: 'Real-Time Flight Simulation', description: 'Practice in high-precision simulators that replicate real cockpit environments and emergency scenarios.' },
                  { icon: '🌍', title: 'Global Aviation Standards', description: 'Training aligned with DGCA and international aviation regulations to prepare you for global opportunities.' },
                  { icon: '📚', title: 'Advanced Classrooms', description: 'Interactive learning environments with comprehensive training materials and technology.' },
                  { icon: '🛡️', title: 'Safety First', description: 'Every aspect of training prioritizes safety. Learn industry-standard safety protocols.' }
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-4 sm:gap-6 md:gap-8 lg:gap-10 group cursor-pointer p-4 sm:p-5 md:p-6 rounded-2xl hover:bg-white hover:shadow-lg hover:-translate-x-2 transition-all duration-500 border-2 border-transparent hover:border-brand-primary-100">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-brand-secondary-500 via-brand-secondary-600 to-brand-primary-600 rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0 shadow-lg group-hover:shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 mb-2 sm:mb-3 leading-tight group-hover:text-brand-primary-600 transition-colors duration-300">{feature.title}</h3>
                      <p className="text-slate-600 leading-relaxed text-sm sm:text-base md:text-lg group-hover:text-slate-700 transition-colors duration-300">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section> */}

        <section ref={instagramRef} id="instagram" className="py-14 md:py-16 lg:py-20 bg-brand-neutral-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="max-w-5xl mx-auto space-y-10">
                    {/* <InstagramFeed
                      visible={!!isVisible.instagram}
                      handle="@VayuVegaAviation"
                      profileUrl="https://instagram.com/VayuVegaAviation"
                      limit={6}
                      fallbackImages={[
                        confidentPilot,
                        pilotInCockpit,
                        teamPilots,
                        airplaneRunway,
                        happyPilot,
                        teamPilots
                      ]}
                    /> */}
      
                    {/* Official Instagram embed for additional trust / familiar look */}
                    <div className="pt-4 border-t border-brand-neutral-200">
                      <InstagramEmbed />
                    </div>
                  </div>
                </div>
              </section>


      

      {/* 7️⃣ STUDENT JOURNEY - Global Aviation Career Pathway */}
      <section
        ref={journeyRef}
        id="journey"
        className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-slate-50 to-brand-primary-50"
      >
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">
                Your Journey to the Cockpit
              </h2>
              <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed font-normal">
                A clear pathway from enrollment to airline career
              </p>
            </div>

            <div className="relative">
              {/* Premium Timeline Line */}
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1.5 h-full bg-gradient-to-b from-brand-secondary-500 via-brand-secondary-600 to-brand-primary-600 rounded-full shadow-lg"></div>

              {/* Steps */}
              <div className="space-y-6 sm:space-y-8 md:space-y-10">
                {[
                  {
                    step: '01',
                    title: 'Join Academy',
                    description: 'Enroll in Vayu Vega. Complete admission process and begin your aviation journey.',
                    icon: '🎓'
                  },
                  {
                    step: '02',
                    title: 'Ground Training',
                    description: 'Master aviation theory, regulations, and technical knowledge in our advanced classrooms.',
                    icon: '📚'
                  },
                  {
                    step: '03',
                    title: 'Flight Training',
                    description: 'Hands-on flight experience with expert instructors. Build hours and master skills.',
                    icon: '✈️'
                  },
                  {
                    step: '04',
                    title: 'Certification',
                    description: 'Complete DGCA examinations and obtain your Commercial Pilot License.',
                    icon: '✅'
                  },
                  {
                    step: '05',
                    title: 'Airline Career',
                    description: 'Our placement team connects you with leading airlines. Start your commercial pilot career.',
                    icon: '👨‍✈️'
                  }
                ].map((journeyStep, index) => (
                  <div
                    key={index}
                    className={`flex flex-col md:flex-row items-center gap-6 sm:gap-8 md:gap-12 ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className="w-full md:w-1/2">
                      <div className={`bg-gradient-to-br from-white via-brand-secondary-50 to-brand-primary-50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 shadow-2xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:scale-[1.02] border-2 border-brand-primary-100 hover:border-brand-primary-400 group ${
                        isVisible.journey ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                      }`}
                      style={{transitionDelay: `${index * 200}ms`}}
                      >
                        <div className="flex items-center gap-4 sm:gap-6 md:gap-8 mb-4 sm:mb-6 md:mb-8">
                          <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-gradient-to-br from-brand-secondary-500 via-brand-secondary-600 to-brand-primary-600 rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl md:text-4xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 flex-shrink-0">
                            {journeyStep.icon}
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-brand-primary-700 mb-1 sm:mb-2 tracking-wide uppercase group-hover:text-brand-secondary-600 transition-colors duration-300">
                              Step {journeyStep.step}
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-brand-primary-800 leading-tight group-hover:text-brand-primary-700 transition-colors duration-300">
                              {journeyStep.title}
                            </h3>
                          </div>
                        </div>
                        <p className="text-brand-neutral-800 leading-relaxed text-sm sm:text-base group-hover:text-brand-primary-800 transition-colors duration-300">
                          {journeyStep.description}
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:block md:w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8️⃣ TESTIMONIALS / SUCCESS STORIES - Global Aviation Success */}
      <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-white via-brand-secondary-50/20 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">
                Success Stories
              </h2>
              <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed font-normal">
                Hear from pilots who started their journey with Vayu Vega
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
              {[
                {
                  name: 'Captain Rajesh Kumar',
                  role: 'First Officer, IndiGo',
                  image: confidentPilot,
                  quote: 'Vayu Vega gave me the foundation I needed. The instructors are world-class and the training is comprehensive. Today, I\'m flying for one of India\'s leading airlines.',
                  rating: 5
                },
                {
                  name: 'Captain Priya Sharma',
                  role: 'Commercial Pilot, Air India',
                  image: femalePilot,
                  quote: 'The DGCA-approved curriculum and hands-on training prepared me perfectly. The placement support was exceptional — I had multiple job offers before graduation.',
                  rating: 5
                },
                {
                  name: 'Captain Arjun Mehta',
                  role: 'First Officer, Akasa Air',
                  image: happyPilot,
                  quote: 'From ground school to my first commercial flight, Vayu Vega was with me every step. The modern facilities and expert guidance made all the difference.',
                  rating: 5
                }
              ].map((testimonial, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border-2 border-slate-100 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:scale-[1.02] group ${
                    isVisible.pathway ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{transitionDelay: `${index * 150}ms`}}
                >
                  <div className="flex items-center gap-1 mb-4 sm:mb-5 md:mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 group-hover:scale-110 transition-transform duration-300" style={{transitionDelay: `${i * 50}ms`}} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6 sm:mb-7 md:mb-8 italic group-hover:text-slate-900 transition-colors duration-300">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full overflow-hidden border-2 border-slate-300 shadow-lg group-hover:border-brand-primary-400 group-hover:scale-110 transition-all duration-300 flex-shrink-0">
                      <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div>
                      <div className="font-normal text-slate-900 text-sm sm:text-base group-hover:text-brand-primary-600 transition-colors duration-300">{testimonial.name}</div>
                      <div className="text-slate-600 text-xs sm:text-sm font-normal group-hover:text-slate-700 transition-colors duration-300">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9️⃣ STRONG FINAL CTA SECTION - Global Aviation Career Call */}
      <section className="py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-900 via-brand-primary-900 via-brand-secondary-900 to-slate-900 text-white relative overflow-hidden">
        {/* Premium Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-secondary-500/20 via-brand-primary-500/15 to-brand-secondary-500/20"></div>
          <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-brand-secondary-500/15 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-brand-secondary-500/15 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight tracking-tight">
              The Sky Is Not the Limit —<br />
              <span className="bg-gradient-to-r from-brand-secondary-300 via-brand-secondary-200 to-brand-primary-300 bg-clip-text text-transparent">
                It's Your Career.
              </span>
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed font-normal">
              Start your journey to becoming a commercial pilot today. Join India's premier aviation academy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4">
              <Link
                to="/ContactUs"
                className="group w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-brand-primary-600 via-brand-secondary-600 to-brand-primary-700 text-white font-normal text-sm sm:text-base rounded-xl hover:from-brand-primary-700 hover:via-brand-secondary-700 hover:to-brand-primary-800 transition-all duration-300 shadow-xl hover:shadow-brand-secondary-500/50 hover:scale-105 hover:-translate-y-1 transform text-center"
              >
                <span className="flex items-center justify-center gap-2 sm:gap-3">
                  Apply Now
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
              <Link
                to="/TrainingProgram"
                className="group w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-transparent border-2 border-white text-white font-normal text-sm sm:text-base rounded-xl hover:bg-white/20 hover:border-white transition-all duration-300 shadow-xl hover:scale-105 transform text-center"
              >
                Schedule Campus Visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
