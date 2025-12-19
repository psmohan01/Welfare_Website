import  { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./contact.css"; // your CSS file

function ContactPage() {
  useEffect(() => {
    const animatedElements = document.querySelectorAll(
      ".reveal, .fade-up, .slide-left, .slide-right, .zoom-fade, .blur-reveal"
    );

    function revealOnScroll() {
      animatedElements.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          el.classList.add("active");
        }
      });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    return () => window.removeEventListener("scroll", revealOnScroll);
  }, []);
    const bookMeeting = () => {
    window.open("https://cal.com/welfarehealthtech-uchmv5/30min", "_blank"); 
};
  const navigate = useNavigate();
  function goToCareer() {
    navigate("/career");
  }

  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero scroll-animate fade-up">
        <div className="hero-text">
          <h1 className="fade-up">How can we help you?</h1>

          <p className="fade-up" style={{ transitionDelay: "0.2s" }}>
            Please select your area of interest below. <br />
            A Welfare Health Tech representative will contact you shortly after
            receiving your request.
          </p>
        </div>

        <div className="hero-image zoom-fade">
          <img src="src\assets\back1.png" alt="Hero" />
        </div>
      </section>

      {/* LOOKING FOR SECTION */}
      <section
        className="looking-for scroll-animate slide-left parallax-section"
        data-speed="0.25"
      >
        <h2 className="fade-up">I&#8217;m Looking For</h2>

        <p className="fade-up" style={{ transitionDelay: "0.2s" }}>
          Please select your area of interest below. <br />
          A Welfare Health Tech representative will contact you shortly after
          receiving your request.
        </p>

        <div className="options">
          {/* LEFT CARD */}
          <div className="left-card slide-left">
            <img src="src\assets\career.png" alt="Careers" style={{ width: "100px" }} />

            <p>
              At Welfare Health Tech, we&#8217;re always looking for passionate, <br />
              talented people who want to make a real impact in health <br />
              technology and welfare innovation. If you're committed to <br />
              improving lives through technology, we&#8217;d love to hear from you.
            </p>

            <a onClick={goToCareer} href="#" className="btn">
              Apply
            </a>
          </div>

          {/* RIGHT CARD */}
          <div className="right-card slide-right">
            <img src="src\assets\client.png" alt="Client" style={{ width: "80px" }} />
            <p>
              At Welfare Health Tech, we&#8217;re here to support your health-tech <br />
              and welfare-focused needs. Whether you&#8217;re seeking solutions, <br />
              partnerships, product demos, or consultations, our team is <br />
              ready to help.
            </p>
            <a href="#" onClick={bookMeeting} className="btn"> Book A Meeting</a>
          </div>
        </div>
      </section>

      <section className="scroll-animate fade-up">
        <div className="inputs">
          <div className="address slide-left">
            <h2>We’re here to help</h2>
            <p>Need help with a project, have a question about our work? We’re here.</p>
          </div>
          <div className="input slide-right">
            <input type="text" placeholder="Name"/>
            <input type="email" placeholder="Email address" />
            <textarea placeholder="Message"></textarea>
            <button type="submit">Submit</button>
          </div>
        </div>
      </section>
    </div>
  );
}
export default ContactPage;