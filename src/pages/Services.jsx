import { Link } from 'react-router-dom'
import CarouselBanner from '../components/CarouselBanner'
import {
  Wifi, Cpu, Brain, Camera, Plane, Wrench, Factory, ArrowRight,
  CheckCircle2
} from 'lucide-react'

const carouselSlides = [
  {
    image: '/hero_iot.png',
    title: 'End-to-End Turnkey IoT Solutions',
    desc: 'Integrating hardware, firmware, and cloud dashboards to deliver intelligent, connected systems for industrial and commercial deployment.',
    badge: 'Turnkey IoT'
  },
  {
    image: '/workspace_lab.png',
    title: 'Hardware & Mechanical Prototyping',
    desc: 'From schematic design and multilayer PCB layouts to 3D enclosures, compliance testing, and full DFM manufacturing support.',
    badge: 'Hardware Engineering'
  },
  {
    image: '/team_collaboration.png',
    title: 'Embedded Firmware & RTOS',
    desc: 'Custom safety-critical systems, device drivers, and board support packages (BSP) for ARM Cortex and FPGA architectures.',
    badge: 'Embedded Systems'
  }
]

const services = [
  {
    icon: Wifi,
    image: '/hero_iot.png',
    title: 'IoT Solutions',
    desc: 'Complete IoT ecosystem development — from sensor nodes to cloud dashboards. We design, develop and deploy connected systems that generate actionable insights.',
    features: ['Sensor Integration & Edge Gateways', 'Cloud Platform Development (AWS/Azure)', 'Real-Time Monitoring Dashboards', 'OTA Firmware Updates', 'Industrial IoT (IIoT) Protocols', 'Custom IoT Hardware Design'],
  },
  {
    icon: Cpu,
    image: '/team_collaboration.png',
    title: 'Embedded Systems',
    desc: 'Custom embedded solutions built for performance, reliability and longevity. From bare-metal to RTOS, we cover the full embedded stack.',
    features: ['ARM Cortex-M/A Development', 'RTOS (FreeRTOS, Zephyr)', 'Custom PCB Design & Layout', 'BSP & Driver Development', 'Bootloader Development', 'Hardware-Software Co-Design'],
  },
  {
    icon: Brain,
    image: '/edge_ai_system.png',
    title: 'AI & Edge Computing',
    desc: 'Bring intelligence to the edge with on-device ML models. Computer vision, anomaly detection and predictive maintenance — all running locally.',
    features: ['TensorFlow Lite / ONNX Runtime', 'Computer Vision & Object Detection', 'Anomaly Detection Models', 'Neural Network Optimization', 'Edge AI Hardware Selection', 'Model Training & Deployment'],
  },
  {
    icon: Camera,
    image: '/deception_detection.png',
    title: 'Camera Systems',
    desc: 'Industrial-grade camera solutions for inspection, surveillance and autonomous systems. Multi-spectral, thermal and high-speed imaging.',
    features: ['Machine Vision Systems', 'Multi-Spectral Imaging', 'Video Analytics Platform', 'Thermal Camera Integration', 'Image Processing Pipelines', 'ONVIF / RTSP Compliance'],
  },
  {
    icon: Plane,
    image: '/robotics_dev.png',
    title: 'Drone Solutions',
    desc: 'Autonomous drone platforms with custom payloads, advanced flight controllers and mission planning software for agricultural and industrial use.',
    features: ['Custom Flight Controllers', 'Payload Integration', 'Mission Planning Software', 'Autonomous Navigation', 'Ground Control Stations', 'Agricultural Spray Systems'],
  },
  {
    icon: Wrench,
    image: '/workspace_lab.png',
    title: 'Hardware Product Development',
    desc: 'Full product lifecycle engineering — from concept and schematic to prototyping, testing and production. DFM-optimized designs.',
    features: ['Concept to Production', 'Schematic & PCB Design', '3D Enclosure Design', 'Rapid Prototyping', 'EMC/EMI Compliance', 'BOM Optimization'],
  },
  {
    icon: Factory,
    image: '/iot_gateway.png',
    title: 'Manufacturing Services',
    desc: 'Small to medium batch manufacturing with rigorous quality control. Assembly, testing and packaging under one roof.',
    features: ['PCB Assembly (SMT & Through-Hole)', 'Functional Testing', 'Conformal Coating', 'Box Build Assembly', 'Quality Inspection', 'Logistics & Fulfillment'],
  },
]

export default function Services() {
  return (
    <>
      <CarouselBanner
        title="Our Services"
        description="End-to-end technology services from concept to production. We bring expertise across hardware, firmware, AI and cloud."
        slides={carouselSlides}
      />

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {services.map((s, i) => (
              <div key={i} className="service-card" style={{ padding: '2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '260px 1.2fr 1fr', gap: '2rem', alignItems: 'start' }}>
                  {/* Service Image */}
                  <div style={{ height: '180px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
                    <img src={s.image} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                  {/* Service Details */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                      <div className="service-icon" style={{ marginBottom: 0, padding: '0.5rem', background: 'rgba(204,27,27,0.06)', borderRadius: 'var(--radius-sm)' }}>
                        <s.icon size={20} style={{ color: 'var(--color-primary)' }} />
                      </div>
                      <h3 style={{ fontSize: '1.35rem', margin: 0, fontWeight: '600', color: 'var(--color-text)' }}>{s.title}</h3>
                    </div>
                    <p style={{ marginBottom: '1.5rem', fontSize: '0.925rem', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>{s.desc}</p>
                    <Link to="/contact" className="btn btn-primary btn-sm">
                      Inquire Now <ArrowRight size={14} />
                    </Link>
                  </div>
                  {/* Service Capabilities */}
                  <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '600' }}>
                      Capabilities
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.65rem' }}>
                      {s.features.map((f, j) => (
                        <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                          <CheckCircle2 size={14} style={{ color: 'var(--color-success)', minWidth: '14px' }} />
                          {f}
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

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Need a Custom Solution?</h2>
          <p>Our engineering team is ready to discuss your requirements and propose a tailored solution.</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-primary btn-lg">Get a Quote</Link>
            <Link to="/portfolio" className="btn btn-white btn-lg">See Our Projects</Link>
          </div>
        </div>
      </section>
    </>
  )
}
