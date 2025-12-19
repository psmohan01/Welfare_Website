import style from "./footer.module.css"
import { useNavigate } from "react-router-dom";
function footer()
{
    const linkedin = () => {
    window.open("https://www.linkedin.com/in/welfare-healthtech-a9703038a", "_blank"); 
};
    const facebook = () => {
    window.open("https://www.facebook.com", "_blank"); 
};
    const instagram = () => {
    window.open("https://www.instagram.com", "_blank"); 
};
    const bookMeeting = () => {
    window.open("https://cal.com/welfarehealthtech-uchmv5/30min", "_blank"); 
};
 const navigate = useNavigate();

    function goToHome() {
    navigate("/");
    }

    function goToAbout() {
    navigate("/about");
  }
    function goToServices() {
    navigate("/service");
  }
    function goToCareer() {
    navigate("/career");
  }
    function goToContact() {
    navigate("/contact");
  }
  const currentPath = location.pathname;

    return(
        <footer>
            <div className={style.container}>
            <div className={style.footer}>
                <div className={style.contents}>
                    <div className={style.c1}>
                         <div className={style.logo}>
                            <img src="src\assets\Logo.jpg" alt="logo" />
                         </div>
                         <div className={style.media}>
                            <p>Follow me on other channels</p>
                            <div id={style.mediaBox1} className={style.mediaBox} onClick={linkedin}>
                                    <div className={style.mediaImg}>
                                        <img  src="\src\assets\media1.png" alt="linkedin" />
                                    </div>
                                    <div className={style.mediaName}>
                                        <div className={style.name}>
                                        <p className={style.p1}>Linkedin</p>
                                        </div>
                                        
                                            <img src="\src\assets\arrow.png" alt="arrow" />
                                       
                                    </div>
                                       
                                
                               
                                
                            </div>
                            <div id={style.mediaBox2} className={style.mediaBox} onClick={facebook}>
                                <div className={style.mediaImg}>
                                    <img src="src\assets\media2.png" alt="facebook" />
                                </div>
                                <div className={style.mediaName}>
                                    <div className={style.name}>
                                        <p className={style.p1}>Facebook</p></div>
                                        <img src="src\assets\arrow.png" alt="arrow" />
                                </div>
                            </div>
                            <div id={style.mediaBox3} className={style.mediaBox} onClick={instagram}>
                                 <div className={style.mediaImg}>
                                    <img src="src\assets\media3.png" alt="instagram" />
                                </div>
                                <div className={style.mediaName}>
                                    <div className={style.name}>
                                        <p className={style.p1}>Instagram</p></div>
                                        <img src="src\assets\arrow.png" alt="arrow" />
                                </div>
                            </div>

                         </div>
                    </div>
                        <div className={style.c2}>
                            {currentPath !== "/" && (<a onClick={goToHome}>Home</a> )}
                            {currentPath !== "/about" && ( <a onClick={goToAbout}>About Us</a> )}
                            {currentPath !== "/service" && ( <a onClick={goToServices}>Services</a> )}
                            {currentPath !== "/career" && ( <a onClick={goToCareer}>Career</a>)}
                            {currentPath !== "/contact" && (
                                <a onClick={goToContact}>Contact Us</a>
                            )}
                        </div>
                       
                            {location.pathname !== "/contact" && (
                                <div className={style.c3}>
                                <div className={style.para}>
                                    <p className={style.p2}>
                                    Welfare Healthtech specializes in accurate, compliant, and efficient 
                                    medical coding solutions for healthcare providers. Our expert team ensures 
                                    seamless billing, optimized reimbursements, and regulatory compliance.
                                    </p>
                                </div>
                                <div className={style.bookMeet}>
                                    <button onClick={bookMeeting}>Book a Meeting</button>
                                </div>
                                </div>
                            )}
                            {location.pathname === "/contact" && (
                            <div className={style.c4}>
                            <div className={style.map} style={{ marginTop: "30px" }}>
                                    <iframe
                                    title="Welfare HealthTech Map"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3907.2814421263383!2d78.13266367587565!3d11.674455341986313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf17a651aa6eb%3A0xa615294c66a77469!2sWELFARE%20HEALTHTECH!5e0!3m2!1sen!2sin!4v1764304663011!5m2!1sen!2sin"
                                    width="100%"
                                    height="300"
                                    style={{ border: 0, borderRadius: "10px" }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                </div>
                                <div>
                                    <p><b>Address:</b> Gf. 379-1, SS pushpam Complex, Bharadhi street, Opp. Gowri theatre, 5-Roads, Salem – 636 004</p>
                                    <p><b>Phone:</b> +91 93610 92723, +91 93443 54654, +91 96003 63797</p>
                                    <p><b>Email:</b> info@welfarehealthtechslm.com</p>
                                </div>
                                </div>
                            
                        )}
                       
                
                </div>
            </div>
            <div className={style.bottom}>
                <div className={style.copy}>
                    <p className={style.p2} >&copy; Welfare HealthTech. All Rights Reserved.</p>
                </div>
                <div className={style.privacy}>
                    <p className={style.p2}>Terms & Conditions</p>
                    <p className={style.p2}>Privacy Policy</p>
                </div>
            </div>
            
            </div>
        </footer>
    )
}
export default footer;