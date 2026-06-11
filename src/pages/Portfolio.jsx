import { useState } from 'react'
import CarouselBanner from '../components/CarouselBanner'

const carouselSlides = [
  {
    image: '/drone_compute.png',
    title: '3-Camera UAV Flight Payloads',
    desc: 'Developed and field-deployed a custom triple-camera vision and compute payload for an agricultural Unicorn startup, enabling sub-decimeter precision spray control.',
    badge: 'Drone Tech'
  },
  {
    image: '/mifi_system.png',
    title: 'Defence Grade 5G MiFi Telemetry',
    desc: 'Completed design, global compliance testing (TUV, FCC, carrier certification) and pilot manufacturing of a ruggedized encrypted 5G mission control system.',
    badge: 'Defence Communications'
  },
  {
    image: '/team_collaboration.png',
    title: 'Integrated Hardware & Software Prototyping',
    desc: 'Delivering end-to-end turnkey engineering services, supporting innovators from schematics and multi-layer PCBs to mass production yield scaling.',
    badge: 'Product Development'
  }
]

const projects = [
  {
    image: '/iot_gateway.png',
    title: 'Smart Factory IoT Platform',
    category: 'IoT',
    client: 'Leading Automotive OEM',
    desc: 'Deployed 500+ sensor nodes across 3 manufacturing plants for real-time production monitoring, predictive maintenance and OEE tracking.',
    tags: ['AWS IoT', 'InfluxDB', 'Grafana', 'MQTT', 'ESP32'],
    featured: true,
  },
  {
    image: '/dms_system.png',
    title: 'Vehicle Telematics System',
    category: 'Embedded',
    client: 'Fleet Management Company',
    desc: 'Custom telematics hardware with GPS, OBD-II, 4G and cloud dashboard for fleet tracking, driver behavior and fuel monitoring.',
    tags: ['STM32', 'GPS', '4G LTE', 'React', 'Node.js'],
    featured: true,
  },
  {
    image: '/edge_ai_system.png',
    title: 'Edge AI Quality Inspector',
    category: 'AI',
    client: 'Electronics Manufacturer',
    desc: 'On-device defect detection system using computer vision — 99.2% accuracy, 30ms inference on Jetson Xavier NX.',
    tags: ['NVIDIA Jetson', 'TensorRT', 'OpenCV', 'Python', 'GigE Vision'],
    featured: true,
  },
  {
    image: '/drone_compute.png',
    title: 'Agricultural Drone Platform',
    category: 'Drone',
    client: 'AgriTech Startup',
    desc: 'Autonomous crop spraying drone with RTK GPS, 10L payload and mission planning app covering 20 acres per flight.',
    tags: ['PX4', 'ROS2', 'RTK GPS', 'Flutter', 'MAVLink'],
    featured: true,
  },
  {
    image: '/deception_detection.png',
    title: 'Multi-Camera Surveillance',
    category: 'Camera',
    client: 'Smart City Project',
    desc: 'AI-powered 100+ camera surveillance network with face detection, ANPR, crowd analytics and centralized command center.',
    tags: ['ONVIF', 'DeepStream', 'TensorRT', 'PostgreSQL', 'React'],
    featured: false,
  },
  {
    image: '/iot_gateway.png',
    title: 'Cold Chain Monitoring System',
    category: 'IoT',
    client: 'Pharma Logistics',
    desc: 'Temperature and humidity monitoring for pharmaceutical cold chain with SMS/email alerts and regulatory compliance reports.',
    tags: ['LoRa', 'AWS', 'React', 'BLE', 'nRF52'],
    featured: false,
  },
  {
    image: '/mifi_system.png',
    title: 'Defence Communication Module',
    category: 'Embedded',
    client: 'Defence Establishment',
    desc: 'Ruggedized encrypted communication module for field operations with AES-256 encryption and MIL-STD compliance.',
    tags: ['FPGA', 'AES-256', 'MIL-STD', 'VHDL', 'Linux'],
    featured: false,
  },
  {
    image: '/workspace_lab.png',
    title: 'Wearable Health Monitor',
    category: 'AI',
    client: 'Healthcare Startup',
    desc: 'Continuous health monitoring wearable with ECG, SpO2, temperature sensors and AI-based arrhythmia detection.',
    tags: ['nRF52', 'BLE', 'TensorFlow Lite', 'Flutter', 'Firebase'],
    featured: false,
  },
]

const categories = ['All', 'IoT', 'Embedded', 'AI', 'Drone', 'Camera']

export default function Portfolio() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter)

  return (
    <>
      <CarouselBanner
        title="Project Portfolio"
        description="Explore our successful project deliveries across IoT, embedded systems, AI and hardware development."
        slides={carouselSlides}
      />

      <section className="section">
        <div className="container">
          {/* Filter tabs */}
          <div className="tabs" style={{ justifyContent: 'center', marginBottom: '2.5rem' }}>
            {categories.map(cat => (
              <button
                key={cat}
                className={`tab ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <div className="grid grid-3">
            {filtered.map((p, i) => (
              <div key={i} className="project-card" style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
                <div>
                  <div className="project-card-image" style={{ height: '180px', overflow: 'hidden', position: 'relative', background: 'var(--color-bg-alt)' }}>
                    <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    {p.featured && (
                      <span className="badge badge-primary" style={{
                        position: 'absolute', top: '12px', right: '12px', zIndex: 1
                      }}>Featured</span>
                    )}
                  </div>
                  <div className="project-card-body" style={{ padding: '1.25rem' }}>
                    <span className="badge badge-primary" style={{ marginBottom: '0.5rem', background: 'rgba(204,27,27,0.08)', color: 'var(--color-primary)', border: '1px solid rgba(204,27,27,0.15)' }}>{p.category}</span>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.35rem', color: 'var(--color-text)', lineHeight: '1.4' }}>{p.title}</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-primary)', marginBottom: '0.75rem', fontWeight: '500' }}>
                      Client: {p.client}
                    </p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: '1.6', marginBottom: '1rem' }}>{p.desc}</p>
                    <div className="project-tags" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                      {p.tags.map((t, j) => (
                        <span key={j} style={{ fontSize: '0.75rem', background: 'var(--color-bg-alt)', padding: '0.15rem 0.4rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>{t}</span>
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
