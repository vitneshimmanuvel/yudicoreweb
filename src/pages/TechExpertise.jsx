import { Link } from 'react-router-dom'
import CarouselBanner from '../components/CarouselBanner'
import { Cpu, Code, Cloud, Database, Layers, Settings, Monitor, Smartphone } from 'lucide-react'

const carouselSlides = [
  {
    image: '/edge_ai_system.png',
    title: 'Advanced Edge AI Processing',
    desc: 'Deploying high-efficiency machine vision and deep learning inference directly on hardware platforms like NVIDIA Jetson and STM32 Cortex-M series.',
    badge: 'On-device AI'
  },
  {
    image: '/iot_gateway.png',
    title: 'Secure Telemetry & Connectivity',
    desc: 'Building high-reliability pipelines utilizing MQTT, Websockets, gRPC, and REST to connect sensor hubs securely to AWS and Azure cloud platforms.',
    badge: 'Cloud & Protocols'
  },
  {
    image: '/robotics_dev.png',
    title: 'Hardware Prototyping & RTOS',
    desc: 'Deep specialization in custom high-speed PCB layouts, FreeRTOS/Zephyr development, and hardware-in-the-loop product verification.',
    badge: 'Embedded Systems'
  }
]

const categories = [
  {
    title: 'Embedded Platforms',
    techs: [
      { icon: Cpu, name: 'ARM Cortex-M/A', desc: 'STM32, NXP, TI' },
      { icon: Cpu, name: 'FPGA / SoC', desc: 'Xilinx, Intel' },
      { icon: Cpu, name: 'NVIDIA Jetson', desc: 'Nano, Xavier, Orin' },
      { icon: Cpu, name: 'Raspberry Pi', desc: 'Industrial Applications' },
      { icon: Cpu, name: 'ESP32 / nRF', desc: 'BLE & WiFi SoCs' },
      { icon: Cpu, name: 'RISC-V', desc: 'Open-Source ISA' },
    ],
  },
  {
    title: 'Software & Frameworks',
    techs: [
      { icon: Code, name: 'C / C++', desc: 'Embedded & Systems' },
      { icon: Code, name: 'Python', desc: 'AI/ML, Automation' },
      { icon: Code, name: 'Rust', desc: 'Safe Systems Code' },
      { icon: Code, name: 'React / Node.js', desc: 'Web Platforms' },
      { icon: Code, name: 'Flutter', desc: 'Mobile Applications' },
      { icon: Code, name: 'ROS2', desc: 'Robotics Middleware' },
    ],
  },
  {
    title: 'Cloud & Connectivity',
    techs: [
      { icon: Cloud, name: 'AWS IoT Core', desc: 'Cloud MQTT Broker' },
      { icon: Cloud, name: 'Azure IoT Hub', desc: 'Device Management' },
      { icon: Database, name: 'InfluxDB', desc: 'Time-Series Data' },
      { icon: Cloud, name: 'Grafana', desc: 'Dashboards' },
      { icon: Layers, name: 'Docker / K8s', desc: 'Containerization' },
      { icon: Cloud, name: 'MQTT / CoAP', desc: 'IoT Protocols' },
    ],
  },
  {
    title: 'RTOS & Operating Systems',
    techs: [
      { icon: Settings, name: 'FreeRTOS', desc: 'Real-Time OS' },
      { icon: Settings, name: 'Zephyr RTOS', desc: 'Modern RTOS' },
      { icon: Settings, name: 'Yocto Linux', desc: 'Custom Linux' },
      { icon: Settings, name: 'Ubuntu Core', desc: 'Snaps & IoT' },
      { icon: Settings, name: 'VxWorks', desc: 'Safety Critical' },
      { icon: Settings, name: 'QNX', desc: 'Automotive Grade' },
    ],
  },
  {
    title: 'AI & Machine Learning',
    techs: [
      { icon: Monitor, name: 'TensorFlow', desc: 'Deep Learning' },
      { icon: Monitor, name: 'PyTorch', desc: 'Research & Production' },
      { icon: Monitor, name: 'OpenCV', desc: 'Computer Vision' },
      { icon: Monitor, name: 'ONNX Runtime', desc: 'Inference Engine' },
      { icon: Monitor, name: 'TensorRT', desc: 'NVIDIA Optimization' },
      { icon: Monitor, name: 'Edge Impulse', desc: 'TinyML' },
    ],
  },
  {
    title: 'Tools & Protocols',
    techs: [
      { icon: Smartphone, name: 'Altium Designer', desc: 'PCB Design' },
      { icon: Smartphone, name: 'KiCad', desc: 'Open-Source EDA' },
      { icon: Smartphone, name: 'SolidWorks', desc: '3D Mechanical' },
      { icon: Smartphone, name: 'Git / CI/CD', desc: 'DevOps' },
      { icon: Smartphone, name: 'JTAG / SWD', desc: 'Debug Interfaces' },
      { icon: Smartphone, name: 'CAN / SPI / I2C', desc: 'Bus Protocols' },
    ],
  },
]

const row1 = ['ARM Cortex-M', 'STM32 MCUs', 'NXP Semiconductors', 'Texas Instruments', 'NVIDIA Jetson', 'ESP32 SoCs', 'nRF52 Series', 'RISC-V ISA']
const row2 = ['Xilinx FPGAs', 'Intel SoCs', 'Raspberry Pi', 'BeagleBone', 'LDS Antenna Tech', 'Microchip PIC', 'AVR MCUs', 'STM8 MCUs']
const row3 = ['Altium Designer', 'KiCad EDA', 'SolidWorks 3D', 'JTAG / SWD Debug', 'OrCAD Layout', 'MATLAB / Simulink', 'LabVIEW Systems', 'Oscilloscopes']
const row4 = ['5G LTE Networks', 'BLE Wireless', 'CAN Bus Systems', 'SPI / I2C Buses', 'LoRaWAN IoT', 'Zigbee Mesh', 'Modbus / RS485', 'Gigabit Ethernet']

function getTechLogo(name) {
  switch (name) {
    case 'ARM Cortex-M':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0091FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
        </svg>
      )
    case 'STM32 MCUs':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#03569B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <text x="5" y="14" fill="#03569B" fontSize="8" fontWeight="bold" fontFamily="sans-serif" stroke="none">ST</text>
        </svg>
      )
    case 'NXP Semiconductors':
    case 'Texas Instruments':
    case 'ESP32 SoCs':
    case 'nRF52 Series':
    case 'Intel SoCs':
    case 'Microchip PIC':
    case 'AVR MCUs':
    case 'STM8 MCUs':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
        </svg>
      )
    case 'NVIDIA Jetson':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#76B900" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6a6 6 0 016 6h-6V6z" fill="#76B900" stroke="none" />
          <path d="M12 12v6a6 6 0 01-6-6h6z" />
        </svg>
      )
    case 'RISC-V ISA':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF3366" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <polygon points="12 2 2 22 22 22" />
          <text x="9" y="20" fill="#FF3366" fontSize="8" fontWeight="bold" fontFamily="sans-serif" stroke="none">V</text>
        </svg>
      )
    case 'Xilinx FPGAs':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EA2D12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M7 7l10 10M17 7L7 17" />
        </svg>
      )
    case 'Raspberry Pi':
    case 'BeagleBone':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C51A4A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <circle cx="12" cy="8" r="5" />
          <circle cx="9" cy="16" r="4" />
          <circle cx="15" cy="16" r="4" />
        </svg>
      )
    case 'Altium Designer':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A98A12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <circle cx="12" cy="12" r="10" />
          <text x="5" y="16" fill="#A98A12" fontSize="11" fontWeight="extrabold" fontFamily="sans-serif" stroke="none">AD</text>
        </svg>
      )
    case 'KiCad EDA':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1572B6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <circle cx="12" cy="12" r="10" />
          <text x="5" y="15" fill="#1572B6" fontSize="10" fontWeight="extrabold" fontFamily="sans-serif" stroke="none">Ki</text>
        </svg>
      )
    case 'SolidWorks 3D':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC3545" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M4 12h16M12 4v16" />
        </svg>
      )
    case 'JTAG / SWD Debug':
    case 'OrCAD Layout':
    case 'MATLAB / Simulink':
    case 'LabVIEW Systems':
    case 'Oscilloscopes':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6C757D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      )
    case '5G LTE Networks':
    case 'BLE Wireless':
    case 'LoRaWAN IoT':
    case 'Zigbee Mesh':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00C853" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <path d="M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.59 16.11a6 6 0 016.82 0M12 20h.01" />
        </svg>
      )
    case 'LDS Antenna Tech':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#CC1B1B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <path d="M12 2L2 22h20L12 2zm0 4l6 12H6l6-12z" />
          <line x1="12" y1="10" x2="12" y2="16" />
        </svg>
      )
    case 'CAN Bus Systems':
    case 'SPI / I2C Buses':
    case 'Modbus / RS485':
    case 'Gigabit Ethernet':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFD600" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <line x1="6" y1="12" x2="18" y2="12" />
        </svg>
      )
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      )
  }
}

export default function TechExpertise() {
  return (
    <>
      <CarouselBanner
        title="Technology Expertise"
        description="Deep expertise across a wide range of hardware platforms, software frameworks, cloud services and development tools."
        slides={carouselSlides}
      />

      {/* Technology Stack Infinite Marquee Slider */}
      <section style={{ 
        background: '#090d16', 
        padding: '5rem 0 4rem 0', 
        color: '#ffffff',
        overflow: 'hidden',
        borderBottom: '1px solid var(--color-border)'
      }}>
        {/* Style block for animations and layout */}
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes marquee-reverse {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
          .marquee-container {
            overflow: hidden;
            white-space: nowrap;
            width: 100%;
            position: relative;
            padding: 0.5rem 0;
            mask-image: linear-gradient(to right, transparent, #000 15%, #000 85%, transparent);
            -webkit-mask-image: linear-gradient(to right, transparent, #000 15%, #000 85%, transparent);
          }
          .marquee-track {
            display: inline-flex;
            gap: 1rem;
            width: max-content;
          }
          .tech-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.6rem;
            background: rgba(30, 41, 59, 0.45);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 9999px;
            padding: 0.6rem 1.35rem;
            color: #ffffff;
            font-weight: 500;
            font-size: 0.9rem;
            transition: all 0.25s ease;
            user-select: none;
          }
          .tech-pill:hover {
            background: rgba(30, 41, 59, 0.85);
            border-color: var(--color-primary-light);
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(239, 83, 80, 0.2);
          }
        `}</style>

        <div className="container" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span style={{ 
            fontSize: '0.8rem', 
            textTransform: 'uppercase', 
            letterSpacing: '0.15em', 
            color: 'var(--color-primary-light)', 
            fontWeight: '700',
            display: 'block',
            marginBottom: '0.75rem'
          }}>
            Technologies
          </span>
          <h2 style={{ 
            fontSize: '2.25rem', 
            fontWeight: '800', 
            color: '#ffffff', 
            margin: '0 0 1rem 0',
            fontFamily: 'var(--font-display)',
            lineHeight: '1.2'
          }}>
            Our Technology Stack and Platforms
          </h2>
        </div>

        {/* Marquee Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Row 1 */}
          <div className="marquee-container">
            <div className="marquee-track" style={{ animation: 'marquee 30s linear infinite' }}>
              {row1.concat(row1).map((tech, idx) => (
                <div key={idx} className="tech-pill">
                  {getTechLogo(tech)}
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="marquee-container">
            <div className="marquee-track" style={{ animation: 'marquee-reverse 35s linear infinite' }}>
              {row2.concat(row2).map((tech, idx) => (
                <div key={idx} className="tech-pill">
                  {getTechLogo(tech)}
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Row 3 */}
          <div className="marquee-container">
            <div className="marquee-track" style={{ animation: 'marquee 32s linear infinite' }}>
              {row3.concat(row3).map((tech, idx) => (
                <div key={idx} className="tech-pill">
                  {getTechLogo(tech)}
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Row 4 */}
          <div className="marquee-container">
            <div className="marquee-track" style={{ animation: 'marquee-reverse 38s linear infinite' }}>
              {row4.concat(row4).map((tech, idx) => (
                <div key={idx} className="tech-pill">
                  {getTechLogo(tech)}
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {categories.map((cat, i) => (
            <div key={i} style={{ marginBottom: '3rem' }}>
              <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: '600', color: 'var(--color-text)' }}>{cat.title}</h3>
              <div className="tech-grid">
                {cat.techs.map((t, j) => (
                  <div key={j} className="tech-card">
                    <div className="tech-icon">
                      <t.icon size={22} />
                    </div>
                    <h4>{t.name}</h4>
                    <p>{t.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
