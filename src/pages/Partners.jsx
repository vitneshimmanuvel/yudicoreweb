import PageBanner from '../components/PageBanner'
import { Award, Shield, Handshake } from 'lucide-react'

const partners = [
  'ARM', 'NVIDIA', 'Texas Instruments', 'STMicroelectronics',
  'Espressif', 'NXP Semiconductors', 'Microchip', 'Xilinx',
  'AWS', 'Microsoft Azure', 'Qualcomm', 'Intel',
]

const certifications = [
  { icon: Award, title: 'ISO 9001:2015', desc: 'Quality Management System certification ensuring consistent quality in all deliverables.' },
  { icon: Shield, title: 'ISO 27001', desc: 'Information Security Management certification for data protection and privacy compliance.' },
  { icon: Award, title: 'IPC-A-610', desc: 'Acceptability of Electronic Assemblies — industry standard for PCB assembly quality.' },
  { icon: Shield, title: 'CE Marking', desc: 'European conformity marking capability for products entering EU markets.' },
  { icon: Award, title: 'FCC Compliance', desc: 'Federal Communications Commission compliance for electromagnetic compatibility.' },
  { icon: Handshake, title: 'MSME Registered', desc: 'Government of India MSME registration for micro, small and medium enterprises.' },
]

export default function Partners() {
  return (
    <>
      <PageBanner
        title="Partners & Certifications"
        description="Strategic partnerships with global technology leaders and industry-recognized certifications."
      />

      {/* Technology Partners */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="label">Technology Partners</span>
            <h2>Trusted by Global Leaders</h2>
            <p>We partner with the world's leading semiconductor and cloud companies to deliver best-in-class solutions.</p>
          </div>
          <div className="partners-grid">
            {partners.map((p, i) => (
              <div key={i} className="partner-logo">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section" style={{ background: 'var(--color-bg-alt)' }}>
        <div className="container">
          <div className="section-header">
            <span className="label">Certifications</span>
            <h2>Quality Assurance</h2>
            <p>Industry certifications that validate our commitment to quality, security and international standards.</p>
          </div>
          <div className="grid grid-3">
            {certifications.map((c, i) => (
              <div key={i} className="card" style={{ textAlign: 'center' }}>
                <div style={{
                  width: '52px', height: '52px', margin: '0 auto 1rem',
                  background: 'rgba(204,27,27,0.08)', color: 'var(--color-primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: 'var(--radius-lg)'
                }}>
                  <c.icon size={24} />
                </div>
                <h4 style={{ marginBottom: '0.5rem' }}>{c.title}</h4>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
