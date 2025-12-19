import style from "./clients.module.css";
import { useState } from "react";
const faqData = [
  {
    q: "What is medical coding, and why is it important?",
    a: "Medical coding is the process of translating healthcare diagnoses, treatments, procedures, and medical services into standardized codes such as CPT, ICD-10, and HCPCS. These codes are critical for accurate billing and claim submission, compliance with healthcare regulations, and ensuring healthcare providers receive appropriate reimbursements. Proper medical coding also supports quality patient care by creating a comprehensive record of services provided."
  },
  {
    q: "How do you ensure coding accuracy and compliance?",
    a: "We uphold rigorous coding accuracy through a combination of certified coders (CPC, CRC, CCS), adherence to industry-standard guidelines (CPT, ICD-10, HCPCS), and regular internal and external audits. Our team maintains an accuracy rate exceeding 95% and ensures compliance with CMS (Centers for Medicare & Medicaid Services) and HIPAA regulations. Continuous education and quality assurance checks are conducted to stay updated with regulatory changes and coding updates."
  },
  {
    q: "Do you offer risk adjustment coding services?",
    a: "Yes, we specialize in Hierarchical Condition Category (HCC) and risk adjustment coding. Our certified coders accurately capture chronic conditions and health statuses, enabling healthcare providers to secure proper reimbursement under risk adjustment models. This ensures compliance and improves revenue cycle management by identifying conditions that require enhanced payment rates."
  },
  {
    q: "Can you handle both outpatient and inpatient coding?",
    a: "Absolutely! We offer expert coding services for both outpatient and inpatient settings. Whether it’s same-day services for outpatient visits or detailed documentation of inpatient hospital stays, our coders ensure precise, timely, and compliant coding. This supports accurate claims submission, improves cash flow, and ensures reimbursement for both short-term and long-term care services."
  },
  {
    q: "What specialties do you cover in your coding services?",
    a: "We provide coding services across multiple specialties, including but not limited to general medicine, surgical procedures, cardiology, oncology, orthopedics, and pediatrics. Our team is equipped to handle coding for complex and specialized procedures while ensuring compliance with industry standards."
  },
  {
    q: "What is your approach to handling coding denials?",
    a: "We take a proactive approach to denials management by identifying common coding issues that lead to claim rejections and working to correct them. Our team promptly reviews denied claims, rectifies errors, and resubmits claims to ensure faster approvals and minimize revenue loss. We also provide insights to clients on improving coding practices to avoid future denials."
  }
];
function clients()
{
     const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
    return(
        <>
            <div className={style.container}>
                <div className={style.innerContainer}>
                <div className={style.title}>
                    <h2>What Our Clients Say</h2>
                </div>
                <div className={style.grid}>
                 <div className={style.clientds}>
                     <div> 
                        <p>"Partnering with Welfare Health Tech has dramatically improved our claim approvals. Their attention to detail, accuracy, and compliance with coding guidelines have significantly streamlined our revenue cycle, leading to faster reimbursements and reduced denials."</p>
                     </div>
                     <div className={style.author}>
                        <p className={style.pd}>-Dr. Emily Roberts.<br/>-Healthcare Administrator</p>
                     </div>

                </div>
                <div className={style.clientds}>
                    <div> 
                        <p>"Welfare Health Tech's team is not only highly skilled and responsive, but their deep expertise in risk adjustment coding has maximized our reimbursements while maintaining strict compliance with regulatory standards."</p>
                     </div>
                     <div className={style.author}>
                        <p className={style.pd}>-Michael Turner.<br/>-Medical Billing Manager</p>
                     </div>
                </div>
                <div className={style.clientds}>
                    <div> 
                        <p>"We've reduced claim denials and improved billing efficiency thanks to their expert coding services. Highly recommend them for any healthcare provider looking for quality and compliance in their coding process!"</p>
                     </div>
                     <div className={style.author}>
                        <p className={style.pd}>-Sarah Mitchell.<br/>-Practice Manager</p>
                     </div>
                </div>
                <div className={style.clientds}>
                    <div> 
                        <p>"Partnering with Welfare Health Tech has dramatically improved our claim approvals. Their attention to detail, accuracy, and compliance with coding guidelines have significantly streamlined our revenue cycle, leading to faster reimbursements and reduced denials."</p>
                     </div>
                     <div className={style.author}>
                        <p className={style.pd}>-Dr. Emily Roberts. <br/>-Healthcare Administrator</p>
                     </div>
                </div>
                </div>
                </div>
                </div>
                <div className={style.titleFaq}>
                <div className={style.container3}>
                    <div className={style.title1}>
                        <h2>Got a question ?<br />Get Your answer</h2>
                     </div>
                        <div className={style.faq}>
                            {faqData.map((item, index) => (
                            <div className={style.faqContent} key={index}>
                                <div className={style.qn} onClick={() => toggleFAQ(index)}>
                                    <h4>{item.q}</h4>
                                </div>
                                <div className={`${style.answer} ${openIndex === index ? style.show : ""}`}>
                                    <p className={style.pd}>{item.a}</p>
                                </div>
                            </div>
                            ))}
                        </div>
                        </div>
                </div>
        </>
    )
}
export default clients;