import ScrolltoTop from "./scrolltoTop";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Homepage from "./Homepage/homePage";
import Aboutpage from "./About/Header"
import Contactpage from "./Contact_Us/contact"
import Servicepage from "./Services/Services"
import Careerpage from "./Career/career"
import Footer from "./Footer/footer"


function Home() {
  return <Homepage />;
}

function About() {
  return <Aboutpage/>;
}

function Contact() {
  return <Contactpage/>;
}
function Service() {
  return <Servicepage/>;
}
function Career() {
  return <Careerpage/>;
}

function App() {
  return (
    <>
    <BrowserRouter>
    <ScrolltoTop/>
      {/* HEADER OUTSIDE ROUTES */}
      <div className="outerContainer">
        <div className="innerContainer">
          <div className="name">
            <div className="pro">
              <img className="logo" src="src/assets/Logo.jpg" />
              <h3>WELFARE HEALTHTECH</h3>
            </div>
          </div>

          <nav className="nav">
            <Link to="/"onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}>Home</Link>|
            <Link to="/about" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}>About us</Link> |
            <Link to="/service" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}>Services</Link> |
            <Link to="/career" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}>Careers</Link> |
            <Link className="button" to="/contact" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}>Contact</Link>
          </nav>
        </div>
      </div>

      <div style={{ marginTop: "100px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/career" element={<Career />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    <Footer/>
    </BrowserRouter>
    </>
  );
}

export default App;
