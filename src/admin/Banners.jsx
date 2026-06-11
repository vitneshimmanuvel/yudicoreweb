import { useState, useEffect } from 'react'
import AdminLayout from './AdminLayout'

export default function Banners() {
  const [bannerActive, setBannerActive] = useState(true)
  const [bannerText, setBannerText] = useState('')
  const [bannerCtaText, setBannerCtaText] = useState('')
  const [bannerCtaUrl, setBannerCtaUrl] = useState('')

  const [popupActive, setPopupActive] = useState(true)
  const [popupTitle, setPopupTitle] = useState('')
  const [popupText, setPopupText] = useState('')
  const [popupCtaText, setPopupCtaText] = useState('')
  const [popupCtaUrl, setPopupCtaUrl] = useState('')
  const [popupImage, setPopupImage] = useState('/mifi_system.png')

  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setBannerActive(localStorage.getItem('yudicore_banner_active') !== 'false')
    setBannerText(localStorage.getItem('yudicore_banner_text') || '🔥 Defence-Grade 5G MiFi System - US Product and Carrier Certified for Mission Control.')
    setBannerCtaText(localStorage.getItem('yudicore_banner_cta_text') || 'Explore Now')
    setBannerCtaUrl(localStorage.getItem('yudicore_banner_cta_url') || '/products')

    setPopupActive(localStorage.getItem('yudicore_popup_active') !== 'false')
    setPopupTitle(localStorage.getItem('yudicore_popup_title') || '5G MiFi & Edge AI Solutions')
    setPopupText(localStorage.getItem('yudicore_popup_text') || 'Explore YudiCore\'s latest carrier-certified 5G communication systems and custom multi-camera edge AI modules designed for high-performance automation.')
    setPopupCtaText(localStorage.getItem('yudicore_popup_cta_text') || 'Get Details Now')
    setPopupCtaUrl(localStorage.getItem('yudicore_popup_cta_url') || '/products')
    setPopupImage(localStorage.getItem('yudicore_popup_image') || '/mifi_system.png')
  }, [])

  const handleSave = (e) => {
    e.preventDefault()
    
    localStorage.setItem('yudicore_banner_active', String(bannerActive))
    localStorage.setItem('yudicore_banner_text', bannerText)
    localStorage.setItem('yudicore_banner_cta_text', bannerCtaText)
    localStorage.setItem('yudicore_banner_cta_url', bannerCtaUrl)

    localStorage.setItem('yudicore_popup_active', String(popupActive))
    localStorage.setItem('yudicore_popup_title', popupTitle)
    localStorage.setItem('yudicore_popup_text', popupText)
    localStorage.setItem('yudicore_popup_cta_text', popupCtaText)
    localStorage.setItem('yudicore_popup_cta_url', popupCtaUrl)
    localStorage.setItem('yudicore_popup_image', popupImage)

    // Trigger local updates
    sessionStorage.removeItem('yudicore_popup_closed')
    window.dispatchEvent(new Event('yudicore_settings_update'))

    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <AdminLayout title="Promotion & Banner Settings" subtitle="Configure the promotional banner bar and the initial load popup on the website.">
      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px' }}>
        
        {/* Top Banner Settings */}
        <div style={{
          background: 'var(--color-surface)',
          padding: '2rem',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'var(--color-text)' }}>Top Announcement Banner</h3>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: '500', fontSize: '0.9rem' }}>
              <input 
                type="checkbox" 
                checked={bannerActive} 
                onChange={e => setBannerActive(e.target.checked)} 
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              Active
            </label>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Banner Text *</label>
              <input 
                type="text" 
                required 
                value={bannerText} 
                onChange={e => setBannerText(e.target.value)} 
                placeholder="Text to display in the banner..." 
                disabled={!bannerActive}
                style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontSize: '0.95rem' }}
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Button Text (CTA)</label>
                <input 
                  type="text" 
                  value={bannerCtaText} 
                  onChange={e => setBannerCtaText(e.target.value)} 
                  placeholder="e.g. Learn More" 
                  disabled={!bannerActive}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontSize: '0.95rem' }}
                />
              </div>
              
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Redirect URL</label>
                <input 
                  type="text" 
                  value={bannerCtaUrl} 
                  onChange={e => setBannerCtaUrl(e.target.value)} 
                  placeholder="e.g. /products or external link" 
                  disabled={!bannerActive}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontSize: '0.95rem' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Initial Popup Settings */}
        <div style={{
          background: 'var(--color-surface)',
          padding: '2rem',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: 'var(--color-text)' }}>Initial Refresh Popup (Modal)</h3>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: '500', fontSize: '0.9rem' }}>
              <input 
                type="checkbox" 
                checked={popupActive} 
                onChange={e => setPopupActive(e.target.checked)} 
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              Active
            </label>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Popup Title *</label>
              <input 
                type="text" 
                required 
                value={popupTitle} 
                onChange={e => setPopupTitle(e.target.value)} 
                placeholder="Popup title heading..." 
                disabled={!popupActive}
                style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontSize: '0.95rem' }}
              />
            </div>

            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Popup Body Text *</label>
              <textarea 
                required 
                value={popupText} 
                onChange={e => setPopupText(e.target.value)} 
                placeholder="Describe the announcement or launch..." 
                rows={3}
                disabled={!popupActive}
                style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontSize: '0.95rem', resize: 'vertical' }}
              ></textarea>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Button Text (CTA)</label>
                <input 
                  type="text" 
                  value={popupCtaText} 
                  onChange={e => setPopupCtaText(e.target.value)} 
                  placeholder="e.g. Get Now" 
                  disabled={!popupActive}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontSize: '0.95rem' }}
                />
              </div>

              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Redirect URL</label>
                <input 
                  type="text" 
                  value={popupCtaUrl} 
                  onChange={e => setPopupCtaUrl(e.target.value)} 
                  placeholder="e.g. /products" 
                  disabled={!popupActive}
                  style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontSize: '0.95rem' }}
                />
              </div>
            </div>

            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Featured Product Image</label>
              <select 
                value={popupImage} 
                onChange={e => setPopupImage(e.target.value)} 
                disabled={!popupActive}
                style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontSize: '0.95rem', background: 'var(--color-surface)' }}
              >
                <option value="/mifi_system.png">Defence-Grade 5G MiFi System</option>
                <option value="/edge_ai_system.png">Multi-Camera Edge AI System</option>
                <option value="/iot_gateway.png">Turnkey IoT Gateway & Sensor Hub</option>
                <option value="/drone_compute.png">Autonomous Drone Compute Platform</option>
                <option value="/deception_detection.png">Multi-Sensor Deception Detection</option>
                <option value="/dms_system.png">Automotive Driver Monitoring (DMS)</option>
                <option value="/hero_iot.png">IoT Core Banner Image</option>
              </select>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
          <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1rem', fontWeight: '600' }}>
            Save Settings
          </button>
          {saved && (
            <span style={{ color: 'var(--color-success)', fontWeight: '500', fontSize: '0.95rem' }}>
              ✅ Settings saved and updated on live website!
            </span>
          )}
        </div>
      </form>
    </AdminLayout>
  )
}
