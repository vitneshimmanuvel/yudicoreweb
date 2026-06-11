import { Link } from 'react-router-dom'
import CarouselBanner from '../components/CarouselBanner'
import { ArrowRight, Car, Shield, Settings, Building2, Activity, Sprout, Truck } from 'lucide-react'

const carouselSlides = [
  {
    image: '/mifi_system.png',
    title: 'Defence & Aerospace Systems',
    desc: 'Deploying ruggedized computing modules, carrier-certified 5G hotspots, and secure encrypted communication systems for critical defence applications.',
    badge: 'Defence verticals'
  },
  {
    image: '/workspace_lab.png',
    title: 'Industrial Automation & IIoT',
    desc: 'Connecting manufacturing lines with high-reliability sensors, custom PLC interfaces and time-series analytics dashboards.',
    badge: 'Industrial IoT'
  },
  {
    image: '/dms_system.png',
    title: 'Automotive & Telematics',
    desc: 'Powering Tier-1 OEMs with custom Telematics Control Units (TCUs) and embedded camera-based Active Safety systems.',
    badge: 'Automotive verticals'
  }
]

const industries = [
  {
    icon: Car,
    title: 'Automotive',
    desc: 'Vehicle telematics, ADAS systems, EV battery management, infotainment platforms and connected car solutions for OEMs and Tier-1 suppliers.',
    projects: '25+ Projects',
    useCases: ['Telematics & Fleet Management', 'ADAS & Safety Systems', 'EV Battery Management', 'In-Vehicle Networking'],
  },
  {
    icon: Shield,
    title: 'Defence & Aerospace',
    desc: 'Ruggedized embedded computing, secure communication systems, drone-based surveillance and mission-critical real-time processing platforms.',
    projects: '15+ Projects',
    useCases: ['Ruggedized Computing', 'Secure Communications', 'Drone Surveillance', 'Command & Control'],
  },
  {
    icon: Settings,
    title: 'Industrial Automation',
    desc: 'PLC integration, SCADA systems, industrial IoT gateways, predictive maintenance solutions and factory floor monitoring platforms.',
    projects: '30+ Projects',
    useCases: ['PLC & SCADA Integration', 'Predictive Maintenance', 'Energy Monitoring', 'Quality Inspection'],
  },
  {
    icon: Building2,
    title: 'Smart Cities',
    desc: 'Smart lighting, environmental monitoring, traffic management, waste management and citizen engagement platforms for urban infrastructure.',
    projects: '10+ Projects',
    useCases: ['Smart Street Lighting', 'Air Quality Monitoring', 'Traffic Management', 'Waste Management'],
  },
  {
    icon: Activity,
    title: 'Healthcare',
    desc: 'Remote patient monitoring, wearable health devices, medical equipment IoT, telemedicine platforms and health data analytics systems.',
    projects: '12+ Projects',
    useCases: ['Remote Patient Monitoring', 'Wearable Health Devices', 'Medical Equipment IoT', 'Health Analytics'],
  },
  {
    icon: Sprout,
    title: 'Agriculture',
    desc: 'Precision farming, drone-based crop monitoring, automated irrigation, soil health tracking and cold chain monitoring for agriculture.',
    projects: '8+ Projects',
    useCases: ['Precision Farming', 'Drone Crop Monitoring', 'Smart Irrigation', 'Cold Chain Tracking'],
  },
  {
    icon: Truck,
    title: 'Logistics & Supply Chain',
    desc: 'Fleet tracking, warehouse automation, cold chain monitoring, package tracking and last-mile delivery optimization platforms.',
    projects: '18+ Projects',
    useCases: ['Fleet Tracking & Management', 'Warehouse Automation', 'Cold Chain Monitoring', 'Route Optimization'],
  },
]

export default function Industries() {
  return (
    <>
      <CarouselBanner
        title="Industries We Serve"
        description="Deep domain expertise across 7+ industry verticals with proven solutions and real-world deployments."
        slides={carouselSlides}
      />

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {industries.map((ind, i) => (
              <div key={i} className="card-flat" style={{ padding: '2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
                  <div>
                    <div style={{ color: 'var(--color-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                      <ind.icon size={40} />
                    </div>
                    <h3 style={{ marginBottom: '0.5rem' }}>{ind.title}</h3>
                    <span className="badge badge-primary" style={{ marginBottom: '1rem', display: 'inline-block' }}>{ind.projects}</span>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.925rem', lineHeight: '1.7' }}>{ind.desc}</p>
                    <Link to="/contact" className="btn btn-primary btn-sm" style={{ marginTop: '1.5rem' }}>
                      Explore Solutions <ArrowRight size={14} />
                    </Link>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>Key Use Cases</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {ind.useCases.map((uc, j) => (
                        <div key={j} style={{
                          display: 'flex', alignItems: 'center', gap: '0.5rem',
                          padding: '0.6rem 1rem', background: 'var(--color-bg-alt)',
                          borderRadius: 'var(--radius-sm)', fontSize: '0.9rem',
                          color: 'var(--color-text-secondary)'
                        }}>
                          <span style={{ color: 'var(--color-primary)', fontWeight: '600' }}>→</span>
                          {uc}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
