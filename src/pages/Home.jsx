import { Link } from 'react-router-dom'
import {
  Cpu, Wifi, Brain, Camera, Plane, Wrench, Factory,
  ArrowRight, Users, Award, Globe, CheckCircle2,
  Zap, Shield, Target, TrendingUp,
  Car, Building2, Activity, Sprout, Truck
} from 'lucide-react'

const services = [
  { icon: Wifi, title: 'IoT Solutions', desc: 'End-to-end IoT ecosystem design, sensor integration, cloud connectivity and real-time monitoring platforms.' },
  { icon: Cpu, title: 'Embedded Systems', desc: 'Custom embedded firmware, RTOS development, PCB design, and hardware-software co-design services.' },
  { icon: Brain, title: 'AI & Edge Computing', desc: 'On-device ML inference, computer vision, predictive analytics and intelligent edge processing systems.' },
  { icon: Camera, title: 'Camera Systems', desc: 'Multi-spectral imaging, vision processing, industrial inspection cameras and surveillance solutions.' },
  { icon: Plane, title: 'Drone Solutions', desc: 'Autonomous drone platforms, flight controllers, payload integration and mission planning software.' },
  { icon: Wrench, title: 'Hardware Development', desc: 'Full product lifecycle from schematic to production — prototyping, DFM, testing and certification.' },
]

const stats = [
  { number: '150+', label: 'Projects Delivered' },
  { number: '50+', label: 'Enterprise Clients' },
  { number: '8+', label: 'Years Experience' },
  { number: '30+', label: 'Engineers' },
]

const industries = [
  { icon: Car, label: 'Automotive' },
  { icon: Shield, label: 'Defence' },
  { icon: Factory, label: 'Industrial' },
  { icon: Building2, label: 'Smart Cities' },
  { icon: Activity, label: 'Healthcare' },
  { icon: Sprout, label: 'Agriculture' },
  { icon: Truck, label: 'Logistics' },
]

const whyUs = [
  { icon: Zap, title: 'Rapid Prototyping', desc: 'Concept to working prototype in weeks, not months.' },
  { icon: Shield, title: 'Production Ready', desc: 'DFM-optimized designs ready for mass manufacturing.' },
  { icon: Target, title: 'Domain Expertise', desc: 'Deep knowledge across automotive, defence and IoT verticals.' },
  { icon: TrendingUp, title: 'Scalable Solutions', desc: 'Architecture designed to scale from pilot to enterprise.' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero" style={{
        backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.95)), url('/hero_iot.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        color: '#ffffff',
        padding: 'var(--space-4xl) 0',
        minHeight: '650px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }} className="animate-fade-in-up">
            <h1 style={{ color: '#ffffff', fontSize: '3rem', fontWeight: '700', lineHeight: '1.2', marginBottom: '1.5rem' }}>
              Building the Future with
              <span className="highlight" style={{ color: 'var(--color-primary-light)', display: 'block', marginTop: '0.5rem' }}> IoT & Embedded Intelligence</span>
            </h1>
            <p style={{ color: 'var(--color-dark-text-secondary)', fontSize: '1.15rem', marginBottom: '2.5rem', lineHeight: '1.7' }}>
              YudiCore Technologies delivers cutting-edge IoT, embedded systems,
              AI and hardware solutions that power innovation across industries.
              From concept to production — we make technology work.
            </p>
            <div className="hero-actions" style={{ justifyContent: 'center', marginBottom: '3.5rem', display: 'flex', gap: '1rem' }}>
              <Link to="/services" className="btn btn-primary btn-lg">
                Explore Services <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-lg" style={{ borderColor: 'var(--color-primary-light)', color: 'var(--color-primary-light)' }}>
                Get a Quote
              </Link>
            </div>
            <div className="hero-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2.5rem' }}>
              {stats.map((s, i) => (
                <div key={i} className="hero-stat" style={{ textAlign: 'center' }}>
                  <h3 style={{ color: '#ffffff', fontSize: '2rem', fontWeight: '700', marginBottom: '0.25rem' }}>{s.number}</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section" id="services-overview">
        <div className="container">
          <div className="section-header">
            <span className="label">What We Do</span>
            <h2>Our Core Services</h2>
            <p>Comprehensive technology services spanning the full product lifecycle — from ideation and design to manufacturing and deployment.</p>
          </div>
          <div className="grid grid-3">
            {services.map((s, i) => (
              <div key={i} className="service-card animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="service-icon">
                  <s.icon size={24} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <Link to="/services" className="learn-more">
                  Learn More <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section" style={{ background: 'var(--color-bg-alt)' }}>
        <div className="container">
          <div className="section-header">
            <span className="label">Industries We Serve</span>
            <h2>Trusted Across Sectors</h2>
            <p>Delivering specialized solutions across diverse industries with deep domain expertise and proven track records.</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
            {industries.map((ind, i) => (
              <Link
                to="/industries"
                key={i}
                className="industry-card"
                style={{ 
                  minWidth: '160px', 
                  flex: '0 1 auto', 
                  animationDelay: `${i * 0.08}s`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '1.5rem',
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  textAlign: 'center',
                  textDecoration: 'none'
                }}
              >
                <ind.icon size={32} style={{ color: 'var(--color-primary)', marginBottom: '0.75rem' }} />
                <h4 style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--color-text)' }}>{ind.label}</h4>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="label">Why YudiCore</span>
            <h2>Why Clients Choose Us</h2>
            <p>We combine deep technical expertise with agile execution to deliver results that matter.</p>
          </div>
          <div className="grid grid-4">
            {whyUs.map((item, i) => (
              <div key={i} className="card" style={{ textAlign: 'center' }}>
                <div style={{
                  width: '56px', height: '56px', margin: '0 auto 1rem',
                  background: 'rgba(204,27,27,0.08)', color: 'var(--color-primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: 'var(--radius-lg)'
                }}>
                  <item.icon size={24} />
                </div>
                <h4 style={{ marginBottom: '0.5rem' }}>{item.title}</h4>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Build Something Extraordinary?</h2>
          <p>Let's discuss your next project. Our team of engineers and domain experts is ready to turn your vision into reality.</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-primary btn-lg">Start a Project</Link>
            <Link to="/portfolio" className="btn btn-white btn-lg">View Our Work</Link>
          </div>
        </div>
      </section>
    </>
  )
}
