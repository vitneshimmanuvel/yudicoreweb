import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { ArrowRight } from 'lucide-react'

const products = [
  {
    image: '/mifi_system.png',
    title: 'Defence-Grade 5G MiFi System',
    desc: 'US product and carrier certified 5G MiFi system designed for rugged defence mission control operations, featuring LDS antenna technology and global compliance certifications.',
    features: ['Tactical Rugged Housing', 'LDS Antenna Technology', 'Global Carrier Certified', 'Military Grade Reliability', 'Secure Device Telemetry'],
    status: 'Certified & Available',
  },
  {
    image: '/edge_ai_system.png',
    title: 'Multi-Camera Edge AI System',
    desc: 'Advanced high-accuracy edge computer vision intelligence module, designed to support multiple global shutter cameras with real-time tracking performance of up to 15 FPS.',
    features: ['Up to 15 FPS Inference', 'Global Shutter Cameras', 'Edge AI Analytics Engine', 'Rugged Heatsink Chassis', 'Constrained & Custom BSP'],
    status: 'Available',
  },
  {
    image: '/iot_gateway.png',
    title: 'Turnkey IoT Gateway & Sensor Hub',
    desc: 'Industrial-grade sensor data collection gateway that builds secure and reliable device-to-cloud telemetry pipelines using REST, MQTT, Websockets, and AWS IoT.',
    features: ['MQTT / Websockets / REST', 'AWS IoT Core Integration', 'Local Buffering & Storage', 'Industrial DIN-rail Mount', 'Secure HTTPS Pipelines'],
    status: 'Available',
  },
  {
    image: '/drone_compute.png',
    title: 'Autonomous Drone Compute Platform',
    desc: 'Custom payload computer and autopilot controller module featuring a 3-camera drone vision setup, successfully deployed and proven for a Unicorn startup.',
    features: ['3-Camera Sensor Deck', 'Autopilot Payloads', 'Custom Flight Control BSP', 'Unicorn Startup Proven', 'Field Test Deployment'],
    status: 'Deployed & Available',
  },
  {
    image: '/deception_detection.png',
    title: 'Multi-Sensor Deception Detection',
    desc: 'Cloud-based multi-sensor AI threat evaluation solution designed for border security, high-stakes airport checkpoints, corporate interviews, and law enforcement.',
    features: ['Multi-Sensor Fusion', 'Physiological Analytics', 'Cloud Web Dashboard', 'High-Stakes Security Ready', 'Airport & Border Deployable'],
    status: 'Available',
  },
  {
    image: '/dms_system.png',
    title: 'Automotive Driver Monitoring (DMS)',
    desc: 'A next-generation 4-camera automotive vision processing unit running high-speed tracking and drowsiness alerts, certified and proven for a automotive Unicorn startup.',
    features: ['4-Camera Cabin Array', 'Real-Time Tracking (15 FPS)', 'Drowsiness/Distraction AI', 'ARAI & CE Certified', 'Automotive Grade Hardware'],
    status: 'Certified & Available',
  },
]

export default function Products() {
  return (
    <>
      <PageBanner
        title="Our Products"
        description="Production-ready hardware and software systems designed for reliability, performance and rapid deployment."
      />

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {products.map((p, i) => (
              <div key={i} className="product-card">
                <div className="product-image">
                  <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
                <div className="product-body" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100% - 200px)', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem', gap: '0.5rem' }}>
                      <h3 style={{ fontWeight: '600', color: 'var(--color-text)', lineHeight: '1.4' }}>{p.title}</h3>
                      <span className="badge badge-success" style={{ fontSize: '0.65rem', whiteSpace: 'nowrap', background: 'rgba(204,27,27,0.08)', color: 'var(--color-primary)', border: '1px solid rgba(204,27,27,0.15)' }}>
                        {p.status}
                      </span>
                    </div>
                    <p style={{ minHeight: '80px' }}>{p.desc}</p>
                    <div className="product-features" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {p.features.map((f, j) => (
                        <span key={j} style={{ fontSize: '0.75rem', background: 'var(--color-bg-alt)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link to="/contact" className="btn btn-primary btn-sm" style={{ marginTop: '1.5rem', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                    Request Quotation <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Need a Custom Hardware Product?</h2>
          <p>We take care of the entire lifecycle — from design, schematic, and prototyping to compliance, global certification, and mass manufacturing.</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-primary btn-lg">Request a Quote</Link>
          </div>
        </div>
      </section>
    </>
  )
}
