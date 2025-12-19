import { useState } from "react";
import styles from './Header.module.css';

function Header() {
  const [activeTab, setActiveTab] = useState("mission");

  const [selectedCard, setSelectedCard] = useState("");

 function de() {
  return (
    <p>
      We are committed to delivering top-quality services that set benchmarks
      in the industry. Our focus on precision and performance ensures that our
      clients remain ahead in the competitive healthcare space.
    </p>
  );
}
function Ie() {
  return (
    <p>
     We uphold the highest standards of ethics and integrity across all departments. Our unified team collaborates seamlessly to ensure that every service we deliver aligns with our core values.
    </p>
  );
}

function Gl() {
  return (
    <p>
     We strive to be the provider of choice in the global healthcare and Knowledge Process Outsourcing (KPO) sectors. Our vision is to become a global leader, delivering innovative solutions that meet the evolving needs of the healthcare industry.
    </p>
  );
}

function Cs() {
  return (
    <p>
    Achieving high accuracy, exceptional client satisfaction, and mutual success is at the heart of everything we do. Our partnerships are built on trust, transparency, and a commitment to shared success.
    </p>
  );
}


  return (
    <>
      <div className={styles.intro}>
        <div className={styles.content}>
            <div className={styles.introContent}>
                <h1 className={styles.title}>About Us</h1>
                <p className={styles.para1}>YOUR BUSINESS GOALS ARE OUR TOP PRIORITY</p>
                </div>
               <div className={styles.cardlayout}>
              <div className={styles.card4}  onMouseEnter={() => setSelectedCard("de")}
          onMouseLeave={() => setSelectedCard("")}><b>Delivering Excellence</b></div>
              <div className={styles.card5}  onMouseEnter={() => setSelectedCard("Ie")}
          onMouseLeave={() => setSelectedCard("")}><b>Integrity and Ethics</b></div>
             <div className={styles.card6}  onMouseEnter={() => setSelectedCard("Gl")}
          onMouseLeave={() => setSelectedCard("")}><b>Global Leadership</b></div>
             <div className={styles.card7}  onMouseEnter={() => setSelectedCard("Cs")}
          onMouseLeave={() => setSelectedCard("")}><b>Client-Centric Success</b></div>  
             </div>    
      <div className={styles.fixedContentArea}>
  {selectedCard === "de" && (
     <div className={styles.cardContentBox}>{de()}</div>
   
  )}
  </div>
  <div className={styles.fixedContentArea1}>
  {selectedCard === "Ie" && (
    <div className={styles.cardContentBox1}>{Ie()}</div>
   
  )}
  </div>
   <div className={styles.fixedContentArea2}>
  {selectedCard === "Gl" && (
    <div className={styles.cardContentBox2}>{Gl()}</div>
   
  )}
  </div>
     <div className={styles.fixedContentArea3}>
  {selectedCard === "Cs" && (
    <div className={styles.cardContentBox3}>{Cs()}</div>
   
  )}
  </div>


      </div>
      </div>
      
    <div className={styles.card}>
      
      <p className={styles.cardText}>WE HOLD OURSELVES TO HIGH STANDARS</p>

      <button 
        className={styles.cardBtn1}
        onClick={() => setActiveTab("mission")}
      >
        Mission
      </button>

      <button 
        className={styles.cardBtn2}
        onClick={() => setActiveTab("vision")}
      >
        Vision
      </button>

      <button 
        className={styles.cardBtn3}
        onClick={() => setActiveTab("values")}
      >
        Values
      </button>

      {activeTab === "mission" && (
        <div className={styles.card1}>
          <p><b>“Your success is our success”</b> We are committed to driving measurable improvements in our customers’ bottom line, recognizing that our growth is intertwined with our clients’ success.</p>
          <p><b>“We excel in healthcare”</b> Our expertise is deeply rooted in healthcare verticals, allowing us to provide highly specialized, industry-focused solutions that deliver optimal results.</p>
          <p><b>Agile and Forward-Thinking</b> We proactively embrace change and leverage innovation to remain a cutting-edge, agile organization that adapts to the evolving healthcare landscape.</p>
          <p><b>Planned and Predictable Growth</b> By utilizing robust planning tools and methodologies, we ensure our growth trajectory is well-structured, predictable, and aligned with both client and market demands.</p>
          <p><b>Commitment to Quality</b> We consistently deliver the highest levels of service quality, exceeding industry standards and surpassing client expectations with every engagement.</p>
          <p><b>Transparent Communication</b> We foster effective and open lines of communication with both internal teams and external partners, ensuring clarity, collaboration, and alignment in all our operations.</p>
          <p><b>Actionable Insights</b>We deliver solutions that extract valuable, actionable insights, empowering our clients to enhance their revenue cycles and optimize financial performance</p>
        </div>
      )}

      {activeTab === "vision" && (
        <div className={styles.card2}>
          <p><b>To Be a Global Leader in Healthcare Coding & Revenue Cycle Management</b>We aspire to become the preferred partner for healthcare organizations worldwide by delivering precise, compliant, and innovative coding solutions that drive operational excellence and financial growth.</p>
          <p><b>Commitment to Accuracy & Compliance</b> Our vision is to consistently exceed industry standards in coding accuracy and regulatory compliance, ensuring our clients receive the highest possible reimbursements while maintaining patient care integrity.</p>
          <p><b>Empowering Healthcare Providers</b> We aim to empower healthcare providers by integrating cutting-edge technology and customizable coding services to enhance efficiency, streamline workflows, and allow providers to focus on patient care.</p>
          <p><b>Leveraging AI & Automation</b>We envision harnessing the power of Artificial Intelligence (AI) and automation to revolutionize medical coding and revenue cycle management, improving speed, accuracy, and scalability. This innovation will enable us to deliver even greater value and ensure continuous process optimization for our clients.</p>
          <p><b>Fostering Long-Term Partnerships</b> We strive to build enduring relationships with our clients through transparency, continuous improvement, and a commitment to delivering unparalleled service, making us the trusted partner in healthcare coding.</p>
          <p><b>Driving Growth through Innovation</b> We are committed to expanding our global footprint by investing in AI-driven solutions, continuous team development, and scalable infrastructure. Our planned growth is focused on adapting to evolving healthcare regulations and industry trends, ensuring sustained excellence and relevance in an ever-changing healthcare landscape</p>
        </div>
      )}

      {activeTab === "values" && (
        <div className={styles.card3}>
          <p>
            At Welfare HealthTech, we respect, transparency, & compliance, in line uphold mutual with our core values of fulfilment, ingenuity, & teamwork.
          </p>
        </div>
      )}
    </div>

      <div className={styles.lcard}>
        <p className={styles.para2}>Our team of certified coding professionals (CPC, CRC, CIC) brings extensive experience across a wide range of specialties, including risk adjustment (HCC), surgical coding, and Medicare/Medicaid billing, ensuring that all claims are coded accurately and compliantly. Our dedication to precision and compliance supports healthcare organizations in not only reducing coding errors but also mitigating risks associated with audits and compliance penalties. We stay updated with the ever-evolving regulatory guidelines, such as those from CMS, HIPAA, and payer-specific rules, ensuring that our clients remain fully compliant with both federal and state-level healthcare laws. </p>
         <p className={styles.para3}> By leveraging advanced coding technologies and meticulous quality assurance processes, we help healthcare providers streamline their operations by eliminating bottlenecks in claim processing and reducing claim denials. Our approach improves first-time claim acceptance rates, which leads to faster reimbursement cycles, reducing delays in cash flow. Our services also contribute to improving financial performance by identifying opportunities for better documentation and charge capture, ensuring that providers receive maximum reimbursement for the care they deliver. With our coding accuracy and efficient workflow management, healthcare organizations can focus more on patient care, while we handle the complexities of coding and revenue cycle management. Our efforts help prevent revenue leakage, drive financial sustainability, and ensure that our clients can thrive in a competitive healthcare environment.</p>
      </div>

    </>
  );
  
}

export default Header;
