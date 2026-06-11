import { useState } from 'react'
import PageBanner from '../components/PageBanner'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Head Office',
    lines: ['YudiCore Technologies Pvt. Ltd.', '#42, 2nd Floor, Tech Park', 'Electronic City, Bangalore – 560100', 'Karnataka, India'],
  },
  {
    icon: Phone,
    title: 'Phone',
    lines: ['+91 80 4567 8901', '+91 98765 43210 (Sales)'],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['info@yudicore.com', 'sales@yudicore.com', 'careers@yudicore.com'],
  },
  {
    icon: Clock,
    title: 'Business Hours',
    lines: ['Monday – Friday: 9:00 AM – 6:00 PM', 'Saturday: 10:00 AM – 2:00 PM', 'Sunday: Closed'],
  },
]

export default function Contact() {
  const [formType, setFormType] = useState('general')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <>
      <PageBanner
        title="Contact Us"
        description="Get in touch with our team. We're here to discuss your project, answer questions, or schedule a consultation."
      />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div>
              <h3 style={{ marginBottom: '1.5rem' }}>Get In Touch</h3>
              <div className="contact-info-cards">
                {contactInfo.map((info, i) => (
                  <div key={i} className="contact-info-card">
                    <div className="icon">
                      <info.icon size={22} />
                    </div>
                    <div>
                      <h4>{info.title}</h4>
                      {info.lines.map((line, j) => (
                        <p key={j}>{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form">
              <h3>Send us a Message</h3>

              {/* Form Type Tabs */}
              <div className="tabs" style={{ marginTop: '1rem' }}>
                {[
                  { key: 'general', label: 'General' },
                  { key: 'service', label: 'Service Inquiry' },
                  { key: 'product', label: 'Product Inquiry' },
                ].map(t => (
                  <button
                    key={t.key}
                    className={`tab ${formType === t.key ? 'active' : ''}`}
                    onClick={() => setFormType(t.key)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {submitted ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                  <h3>Message Sent!</h3>
                  <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                    Thank you for reaching out. Our team will respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input type="text" required placeholder="Your name" />
                    </div>
                    <div className="form-group">
                      <label>Email *</label>
                      <input type="email" required placeholder="you@company.com" />
                    </div>
                    <div className="form-group">
                      <label>Phone</label>
                      <input type="tel" placeholder="+91 98765 43210" />
                    </div>
                    <div className="form-group">
                      <label>Company</label>
                      <input type="text" placeholder="Your company name" />
                    </div>

                    {formType === 'service' && (
                      <div className="form-group full-width">
                        <label>Service Category *</label>
                        <select required>
                          <option value="">Select a service</option>
                          <option>IoT Solutions</option>
                          <option>Embedded Systems</option>
                          <option>AI & Edge Computing</option>
                          <option>Camera Systems</option>
                          <option>Drone Solutions</option>
                          <option>Hardware Development</option>
                          <option>Manufacturing Services</option>
                        </select>
                      </div>
                    )}

                    {formType === 'product' && (
                      <div className="form-group full-width">
                        <label>Product of Interest *</label>
                        <select required>
                          <option value="">Select a product</option>
                          <option>YudiGate IoT Gateway</option>
                          <option>EdgeNode AI Module</option>
                          <option>VisionPro Camera System</option>
                          <option>SensorHub Pro</option>
                          <option>DroneCtrl X1</option>
                          <option>TelemBox Vehicle Tracker</option>
                        </select>
                      </div>
                    )}

                    <div className="form-group full-width">
                      <label>Message *</label>
                      <textarea required placeholder="Describe your requirements or questions..."></textarea>
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
                    <Send size={16} /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.960457604!2d77.6698!3d12.8458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDUwJzQ0LjkiTiA3N8KwNDAnMTEuMyJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="YudiCore Technologies Location"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  )
}
