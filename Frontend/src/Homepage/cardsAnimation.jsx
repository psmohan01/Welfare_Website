import style from "./cardsAnimation.module.css";
function cardsAnimation(){

    return(
        <>
            
        <div className={style.subcard}>
            <div id={style.card1} className={style.content}>
                   <h2 >YOUR BUSINESS GOALS ARE OUR TOP PRIORITY</h2>
                <div className={style.profile}>
                <p className={style.para1}>Our team of certified coding professionals (CPC, CRC, CIC) brings extensive experience across a wide range of specialties, including risk adjustment (HCC), surgical coding, and Medicare/Medicaid billing, ensuring that all claims are coded accurately and compliantly. Our dedication to precision and compliance supports healthcare organizations in not only reducing coding errors but also mitigating risks associated with audits and compliance penalties. We stay updated with the ever-evolving regulatory guidelines, such as those from CMS, HIPAA, and payer-specific rules, ensuring that our clients remain fully compliant with both federal and state-level healthcare laws.</p>
                <img src="src\assets\card1.jpg"  />
                </div>
            </div>
            <div id={style.card2} className={style.content}>
                <h2 >Delivering Excellence</h2>
                <div className={style.profile}>
                    <img src="src\assets\card2.jpg"  />
                    <p className={style.para1}>We are committed to delivering top-quality services that set benchmarks in the industry. Our focus on precision and performance ensures that our clients remain ahead in the competitive healthcare space.</p>
                </div>
            </div>
            <div id={style.card3} className={style.content}>
                <h2 >Integrity and Ethics</h2>
                <div className={style.profile}>
                    <p className={style.para1}>
                        We uphold the highest standards of ethics and integrity across all departments. Our unified team collaborates seamlessly to ensure that every service we deliver aligns with our core values.</p>
                    <img src="src\assets\card3.png"/>
                </div>
            </div>
            <div id={style.card4} className={style.content}>
                <h2 >Global Leadership</h2>
                <div className={style.profile}>
                      <img src="src\assets\card4.png"/>
                    <p className={style.para1}>We strive to be the provider of choice in the global healthcare and Knowledge Process Outsourcing (KPO) sectors. Our vision is to become a global leader, delivering innovative solutions that meet the evolving needs of the healthcare industry.</p>
                </div>
            </div>
            <div id={style.card5} className={style.content}>
                <h2 >Client-Centric Success</h2>
                <div className={style.profile}>
                    <p className={style.para1}>Achieving high accuracy, exceptional client satisfaction, and mutual success is at the heart of everything we do. Our partnerships are built on trust, transparency, and a commitment to shared success.</p>
                    <img src="src\assets\card5.png"/>
                </div>
            </div>
        </div>

        <div className={style.container}>
           
                <div className={style.title}>
                    <h2>Advanced Healthcare RCM & Compliance Solutions</h2>
                </div>
                <div className={style.grid}>
                    <div className={style.services}>
                        <div className={style.imgs}><img src="/src/assets/image1.png"/></div>
                        <div className={style.serviceContent}>
                        <p className={style.pt}>Revenue Cycle Management (RCM)</p>
                        <p className={style.pd}>Comprehensive management of the entire revenue cycle, from coding and claim submission to payment posting and AR calling, aimed at maximizing reimbursements and reducing denials.</p>
                        </div>
                    </div>
                    <div className={style.services}>
                        <div className={style.imgs}><img src="/src/assets/image2.png"/></div>
                        <div  className={style.serviceContent}>
                            <p className={style.pt}>Denials Management</p>
                            <p className={style.pd}>Proactive identification and resolution of coding and billing issues to reduce denial rates, improve claim approvals, and enhance cash flow.</p>
                        </div>
                    </div>
                    <div className={style.services}>
                        <div className={style.imgs}><img src="/src/assets/image3.png"/></div>
                        <div  className={style.serviceContent}>
                            <p className={style.pt}>Charge Entry</p>
                            <p className={style.pd}>Efficient and accurate entry of charges to ensure all billable services are captured for maximum reimbursement</p>
                    </div>
                        </div>
                    <div className={style.services}>
                        <div className={style.imgs}><img src="/src/assets/image4.png"/></div>
                        <div  className={style.serviceContent}>
                            <p className={style.pt}>Quality Assurance (QA)</p>
                            <p className={style.pd}>Dedicated QA team monitoring coding accuracy, consistently exceeding industry benchmarks to mitigate compliance risks and improve financial performance.</p>
                        </div>
                    </div>
                    <div className={style.services}>
                        <div className={style.imgs}><img src="/src/assets/image5.png"/></div>
                        <div  className={style.serviceContent}>
                            <p className={style.pt}>HIPAA-Compliant Services</p>
                            <p className={style.pd}>Secure and confidential coding solutions, ensuring full compliance with HIPAA standards for data protection and patient confidentiality.</p>
                        </div>
                    </div>
                </div>
            </div>    
        <div className={style.container}>
            <div className={style.title}>
                <h2>Industries We Serve</h2>
            </div>
            <div className={style.para2}>
                <p>At Welfare Health Tech, we cater to a wide range of healthcare sectors, delivering tailored medical coding solutions that drive accuracy, efficiency, and compliance. Our expertise extends across hospitals, physician practices, insurance companies, and long-term care facilities, ensuring every organization receives specialized attention to meet their unique needs.</p>
            </div>
            <div className={style.cards}>
                <div className={style.cardsDs}>
                    <div className={style.cardsImg}><img src="/src/assets/service1.png"/></div>
                    <p>Hospitals & Healthcare Systems</p>
                </div>
                <div className={style.cardsDs}>
                    <div className={style.cardsImg}><img src="/src/assets/service2.png"/></div>
                    <p>Physician Practices & Clinics</p>
                </div>
                <div className={style.cardsDs}>
                    <div className={style.cardsImg}><img src="/src/assets/service3.png"/></div>
                    <p>Insurance & Payers</p>
                </div>
                <div className={style.cardsDs}>
                    <div className={style.cardsImg}><img src="/src/assets/service4.png"/></div>
                    <p>Long-Term Care & Rehabilitation Centers</p>
                </div>
            </div>
        </div>     
        </>
    )
}
export default cardsAnimation;