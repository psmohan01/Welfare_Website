// Services.jsx
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Style.css";

const SERVICES = {
  it: {
    id: "it",
    label: "Information Technology (IT)",
    short: "Digital products, platforms, and infrastructure.",
    badge: "Engineering your digital backbone",
    description: [
      "Information Technology (IT) covers the design, deployment, and maintenance of digital systems that power modern business operations.",
      "IT services include network architecture, server configuration, database management, API integrations, and advanced cybersecurity implementations.",
      "Cloud platforms like AWS, Azure, and Google Cloud enable scalable infrastructure, automated backups, monitoring, and cost-optimized resource usage.",
      "Through virtualization, containerization (Docker, Kubernetes), and DevOps pipelines, IT teams streamline development cycles and ensure continuous integration and delivery.",
      "Security layers such as firewalls, intrusion detection, encryption, and zero-trust frameworks protect applications and data from emerging cyber threats."
    ],
    highlights: [
      "Cloud-native infrastructure & DevOps",
      "High-availability & low-latency systems",
      "Enterprise-grade security & compliance",
      "Scalable APIs & microservices"
    ],
    subServices: [
      {
        title: "Web Development",
        img: "https://thumbor.forbes.com/thumbor/fit-in/900x510/https://www.forbes.com/advisor/wp-content/uploads/2023/10/Website-Development.jpg",
        text: "We build fast, secure, and responsive websites tailored to your business needs—from landing pages to enterprise platforms.",
        bullets: [
          "Custom website development",
          "Single-page applications (SPA)",
          "Frontend & backend development",
          "API integration"
        ]
      },
      {
        title: "Mobile App Development",
        img: "https://skipsuniversity.edu.in/wp-content/uploads/2024/03/panorama-banner-startup-company--1170x752.jpg",
        text: "High-performance Android and iOS applications focused on experience, performance, and scalability.",
        bullets: [
          "Native & hybrid app development",
          "UI/UX mobile design",
          "App maintenance & updates"
        ]
      },
      {
        title: "UI/UX Design",
        img: "https://rvu.edu.in/wp-content/uploads/2022/03/Importance-of-UI-UX-Design-813X451-1.png",
        text: "Pixel-perfect, user-first interfaces that make complex products feel simple and intuitive.",
        bullets: [
          "Wireframes & interactive prototypes",
          "User research & journey mapping",
          "Web & mobile UI design"
        ]
      },
      {
        title: "Software Development",
        img: "https://s3.eu-central-1.amazonaws.com/workingtalent-cms/media/_1600x900_crop_center-center_100_none/wat-is-software-testen.png",
        text: "Custom software tailored to your workflows to automate, optimize, and scale operations.",
        bullets: [
          "Business automation solutions",
          "ERP / CRM implementations",
          "SaaS product development"
        ]
      }
    ]
  },
  bpo: {
    id: "bpo",
    label: "Business Process Outsourcing (BPO)",
    short: "Customer operations, back office, and support at scale.",
    badge: "Your extended operations team",
    description: [
      "Business Process Outsourcing (BPO) enables organizations to offload complex, repetitive, and high-volume processes to specialized operational teams.",
      "We design workflows using omnichannel communication platforms, AI-powered automation, and cloud-based tools for maximum efficiency.",
      "Our BPO services cover customer support, technical helpdesk, finance & accounting, HR operations, claims processing, and data management.",
      "We support onshore, offshore, and hybrid models with clearly defined SLAs, KPIs, and real-time analytics dashboards.",
      "The goal: reduce operational overhead, improve customer experience, and give your core teams more time to focus on strategy."
    ],
    highlights: [
      "24/7 multilingual support capability",
      "Omnichannel operations (voice, email, chat)",
      "SLA-driven performance & reporting",
      "Scalable teams for seasonal peaks"
    ],
    subServices: [
      {
        title: "Customer Support Services",
        img: "https://media.istockphoto.com/id/1837425194/photo/call-center-workers.jpg?s=612x612&w=0&k=20&c=q82jzTMwhlruChYnet7Ji0j4jgXZMa2NP_WfyPxNSBQ=",
        text: "Friendly, reliable, and consistent support across channels to keep your customers happy.",
        bullets: [
          "Voice support (inbound & outbound)",
          "Email support",
          "Live chat assistance",
          "Technical helpdesk"
        ]
      },
      {
        title: "Telemarketing Services",
        img: "https://media.istockphoto.com/id/1594331649/photo/a-call-center-worker-sitting-at-a-laptop-in-the-office.jpg?s=612x612&w=0&k=20&c=kRUWGDv7AA4EXM7ZtZ8w97RYKdGHKKIYlwd_0lsXg7s=",
        text: "Proactive outreach to grow your pipeline and conversions with a human, consultative approach.",
        bullets: [
          "Lead generation & qualification",
          "Product / service promotion",
          "Cold calling campaigns",
          "Customer follow-up & retention calls"
        ]
      },
      {
        title: "Data Entry & Processing",
        img: "https://www.shutterstock.com/image-photo/online-invoice-processing-financial-calculation-600nw-2649713311.jpg",
        text: "Accurate, efficient, and secure data handling so your business always works with clean information.",
        bullets: [
          "Online & offline data entry",
          "Data cleansing & standardization",
          "Data mining & enrichment",
          "Form processing & validation",
          "Document digitization"
        ]
      },
      {
        title: "Back-Office Support",
        img: "https://media.istockphoto.com/id/609072850/photo/shes-bringing-some-of-her-bright-ideas-to-the-front.jpg?s=612x612&w=0&k=20&c=w3ITNv_rwk8ET0H272kCrAUf2kc9kRmen3mvbmDUGqo=",
        text: "We take care of the operational backbone while you focus on strategy and growth.",
        bullets: [
          "Order & fulfillment processing",
          "Inventory management assistance",
          "Billing & invoicing support",
          "Record & document management"
        ]
      }
    ]
  },
  robotics: {
    id: "robotics",
    label: "Robotics & Automation",
    short: "Smart factories, AI-driven machines, and Industry 4.0.",
    badge: "From manual to autonomous",
    description: [
      "Robotics & Automation transform repetitive, risky, and manual tasks into highly controlled, intelligent, and autonomous workflows.",
      "Our expertise spans industrial robotics, collaborative robots (Cobots), AGVs/AMRs, and high-precision pick-and-place systems.",
      "We work with PLC, DCS, and SCADA-based architectures using protocols like OPC-UA, Modbus, Profinet, and industrial Ethernet.",
      "By combining machine vision, LiDAR, sensors, and AI models, robots can detect, inspect, and react in real time.",
      "IoT & Smart Automation connect your machines to the cloud for live monitoring, analytics, and predictive maintenance."
    ],
    highlights: [
      "End-to-end automation lifecycle",
      "Industry 4.0 readiness & consulting",
      "AI-powered inspection & vision",
      "IoT-enabled monitored operations"
    ],
    subServices: [
      {
        title: "Industrial Robotics",
        img: "https://resources.news.e.abb.com/images/2025/6/23/1/IRB_6750S_high-performance_space-optimized_shelf_robots.jpg",
        text: "Robots that handle repetitive, heavy, or hazardous tasks with precision and speed.",
        bullets: [
          "Robotic welding cells",
          "Automated assembly lines",
          "Painting & coating systems",
          "Material handling & palletizing"
        ]
      },
      {
        title: "Humanoid & Social Robots",
        img: "https://www.azoai.com/images/news/ImageForNews_1323_16968670169227981.jpg",
        text: "Human-like robots for interaction, assistance, and experience in public and enterprise environments.",
        bullets: [
          "Human–Robot Interaction (HRI)",
          "Speech & voice AI integration",
          "Autonomous navigation & movement"
        ]
      },
      {
        title: "Machine Vision & AI Integration",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRA_v9EHy62n8XzvYH3FjcpbSMBvtr2nXBOZw&s",
        text: "Giving machines the ability to see, understand, and make decisions in milliseconds.",
        bullets: [
          "Object detection & recognition",
          "Quality inspection & defect detection",
          "Dimensional measurement & precision checks"
        ]
      },
      {
        title: "IoT & Smart Automation",
        img: "https://img.freepik.com/premium-photo/smart-home-automation-control-system-innovation-technology-internet-network-concept_628331-974.jpg?semt=ais_incoming&w=740&q=80",
        text: "Connected devices and machines that stream data in real time for smarter decision-making.",
        bullets: [
          "Real-time machine monitoring",
          "Remote control & orchestration",
          "Data collection, dashboards & analytics"
        ]
      }
    ]
  }
};


function Services() {
  // default: IT selected
  const [activeService, setActiveService] = useState("it");
  const current = activeService ? SERVICES[activeService] : null;

  // fade-in / fade-out for "What you get"
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    setAnimate(false); // fade out
    const t = setTimeout(() => setAnimate(true), 10); // then fade in
    return () => clearTimeout(t);
  }, [activeService]);

  // scroll to "Explore our services" section
  const scrollToExplore = () => {
    const section = document.getElementById("explore-services");
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  };

  const handleViewAllServices = () => {
    scrollToExplore();
  };

  const handleHeroPillClick = (serviceId) => {
    setActiveService(serviceId);
    scrollToExplore();
  };
   const navigate = useNavigate();
function goToContact() {
    navigate("/contact");
  }
  return (
    <main className="services-page">
      {/* HERO SECTION – big rounded gradient card */}
      <section className="services-hero">
        <div className="services-hero-card">
          <div className="heading">
            <h1>SERVICES</h1>
          </div>

          <div className="sub-heading">
            <p>
              Our medical coding services are designed to deliver precise,
              compliant, and efficient coding solutions across a variety of
              healthcare specialties. By leveraging our expertise in key areas
              such as Medicare/Medicaid, risk adjustment (HCC), surgical
              procedures, and Evaluation &amp; Management (E/M) coding, we
              ensure that every claim is accurately coded in adherence to
              regulatory standards.
            </p>
          </div>

          <div className="services-hero-actions">
            <button
              type="button"
              className="hero-btn hero-btn-primary"
              onClick={handleViewAllServices}
            >
              View all services
            </button>
            <button type="button" className="hero-btn hero-btn-ghost" onClick={goToContact}>
              Talk to our team
            </button>
          </div>

          <div className="hero-pills">
            <button
              type="button"
              className="pill"
              onClick={() => handleHeroPillClick("it")}
            >
              IT Solutions
            </button>
            <button
              type="button"
              className="pill"
              onClick={() => handleHeroPillClick("bpo")}
            >
              Business Process Outsourcing
            </button>
            <button
              type="button"
              className="pill"
              onClick={() => handleHeroPillClick("robotics")}
            >
              Robotics &amp; Automation
            </button>
          </div>
        </div>
      </section>

      {/* MAIN LAYOUT */}
      <section className="services-layout" id="explore-services">
        <aside className="services-tabs">
          <p className="tabs-title">Explore our services</p>
          <div className="tabs-list">
            {Object.values(SERVICES).map((service) => (
              <button
                key={service.id}
                type="button"
                className={`tab-button ${
                  activeService === service.id ? "is-active" : ""
                }`}
                onClick={() => setActiveService(service.id)}
              >
                <span className="tab-dot" />
                <div className="tab-text">
                  <span className="tab-label">{service.label}</span>
                  <span className="tab-sub">{service.short}</span>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* Detail area */}
        {current ? (
          <div
            key={activeService}
            className={`services-detail services-detail--${activeService}`}
          >
            <div className="detail-badge-row">
              <span className="detail-badge">{current.badge}</span>
            </div>

            <header className="detail-header">
              <h2>{current.label}</h2>
            </header>

            <div className="detail-body">
              <div className="detail-description">
                {current.description.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>

              <div
                className={`detail-highlights ${
                  animate ? "fade-enter" : "fade-exit"
                }`}
              >
                <h4>What you get</h4>
                <ul>
                  {current.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sub-services grid */}
            <div className="subservices-header">
              <h3>{current.label} – Key Sub-Services</h3>
              <p>
                Each card represents a focused offering you can use independently
                or combine into a full-service engagement.
              </p>
            </div>

            <div className="subservices-grid">
              {current.subServices.map((sub) => (
                <article key={sub.title} className="subcard">
                  <div className="subcard-image-wrap">
                    <img src={sub.img} alt={sub.title} />
                  </div>
                  <div className="subcard-content">
                    <h4>{sub.title}</h4>
                    <p className="subcard-text">{sub.text}</p>
                    <ul className="subcard-list">
                      {sub.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="services-detail services-detail--placeholder">
            <div className="detail-badge-row">
              <span className="detail-badge">Choose a service</span>
            </div>
            <header className="detail-header">
              <h2>Select a service to get started</h2>
              <p className="detail-summary">
                Use the tabs above or the quick filters in the hero section to
                explore Information Technology, Business Process Outsourcing,
                and Robotics &amp; Automation. Once you pick a domain, we’ll
                show you a deep dive with capabilities, benefits, and
                sub-services.
              </p>
            </header>
          </div>
        )}
      </section>
    </main>
  );
}

export default Services;
