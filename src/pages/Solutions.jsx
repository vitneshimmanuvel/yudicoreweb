import { Link } from 'react-router-dom'
import CarouselBanner from '../components/CarouselBanner'
import { ArrowRight } from 'lucide-react'

const carouselSlides = [
  {
    image: '/hero_iot.png',
    title: 'Smart Factory Automation',
    desc: 'Integrating advanced sensor networks and edge AI to enable real-time OEE tracking, machinery anomaly detection and automated yield improvement.',
    badge: 'Industrial IoT'
  },
  {
    image: '/drone_compute.png',
    title: 'Autonomous Drone Computations',
    desc: 'Proven flight payload compute modules and multi-camera inspection decks deployed successfully for Unicorn startups.',
    badge: 'Robotics & UAV'
  },
  {
    image: '/dms_system.png',
    title: 'Next-Gen Connected Vehicles',
    desc: 'High-performance automotive vision platforms running active driver monitoring and telematics tracking at 15 FPS.',
    badge: 'Automotive & Telematics'
  }
]

const solutions = [
  {
    num: '01',
    title: 'Smart Factory Automation',
    desc: 'Comprehensive IIoT platform for factory floor monitoring, predictive maintenance and production optimization using edge computing and real-time analytics.',
    features: ['Machine Monitoring', 'Predictive Maintenance', 'OEE Dashboards', 'SCADA Integration'],
  },
  {
    num: '02',
    title: 'Connected Vehicle Platform',
    desc: 'End-to-end vehicle telematics solution with real-time tracking, diagnostics, driver behavior analysis and fleet management capabilities.',
    features: ['GPS Tracking', 'OBD-II Diagnostics', 'Fleet Management', 'Driver Safety Alerts'],
  },
  {
    num: '03',
    title: 'Smart Agriculture System',
    desc: 'IoT-enabled precision farming platform with soil monitoring, automated irrigation, drone-based crop surveillance and yield prediction models.',
    features: ['Soil Sensors', 'Drone Surveillance', 'Auto Irrigation', 'Weather Integration'],
  },
  {
    num: '04',
    title: 'Intelligent Surveillance',
    desc: 'AI-powered video surveillance with real-time object detection, facial recognition, anomaly detection and centralized monitoring dashboards.',
    features: ['AI Video Analytics', 'Face Recognition', 'Intrusion Detection', 'Cloud Recording'],
  },
  {
    num: '05',
    title: 'Healthcare IoT Platform',
    desc: 'Remote patient monitoring system with wearable device integration, vital signs tracking, alerts and telemedicine connectivity.',
    features: ['Wearable Integration', 'Vital Signs Monitor', 'Alert System', 'HIPAA Compliant'],
  },
  {
    num: '06',
    title: 'Smart City Infrastructure',
    desc: 'Integrated urban management platform for smart lighting, waste management, air quality monitoring and traffic optimization.',
    features: ['Smart Lighting', 'Air Quality Monitor', 'Waste Management', 'Traffic Analytics'],
  },
]

export default function Solutions() {
  return (
    <>
      <CarouselBanner
        title="Solutions"
        description="Proven, end-to-end technology solutions designed for specific industry challenges and operational needs."
        slides={carouselSlides}
      />

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {solutions.map((s, i) => (
              <div key={i} className="solution-card">
                <div className="solution-number">{s.num}</div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <div className="solution-features">
                    {solutions[i].features.map((f, j) => (
                      <span key={j}>{f}</span>
                    ))}
                  </div>
                  <Link to="/contact" className="learn-more" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginTop: '1rem', fontSize: '0.875rem', fontWeight: '600', color: 'var(--color-primary)' }}>
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Looking for a Custom Solution?</h2>
          <p>We design and build bespoke solutions tailored to your specific business requirements and industry needs.</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-primary btn-lg">Discuss Your Project</Link>
          </div>
        </div>
      </section>
    </>
  )
}
