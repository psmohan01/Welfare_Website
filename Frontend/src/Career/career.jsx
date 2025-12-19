import { useState,useRef } from "react";
import style from "./career.module.css";


export default function Career() {

  const [selectedJob, setSelectedJob] = useState(null);
  const [activeCategory, setActiveCategory] = useState("it");
     const toApply = () => {
    window.open("https://flu-icon-entered-produce.trycloudflare.com/", "_blank"); }

  const jobs = [
  {
    id: "frontend",
    category: "it",
    title: "Frontend Developer",
    experience: "1–3 Years",
    location: "Chennai – On-site",
    type: "Full-time",
    overview: "We are looking for a skilled Frontend Developer...",
    responsibilities: ["Create UI components", "Optimize performance", "Collaborate with API team"],
    skills: ["HTML", "CSS", "JavaScript", "React", "Git"],
  },

  {
    id: "backend",
    category: "it",
    title: "Backend Developer",
    experience: "2–4 Years",
    location: "Remote",
    type: "Full-time",
    overview: "Build robust and scalable backend systems.",
    responsibilities: ["Develop APIs", "Database design", "Server deployment"],
    skills: ["Node.js", "MongoDB", "SQL"],
  },

  {
    id: "uiux",
    category: "it",
    title: "UI/UX Designer",
    experience: "1–2 Years",
    location: "Bangalore – Hybrid",
    type: "Full-time",
    overview: "Design clean and user-friendly UI.",
    responsibilities: ["Mockups", "User flows", "Work with developers"],
    skills: ["Figma", "Wireframe"],
  },

  {
    id: "mobiledev",
    category: "it",
    title: "Mobile App Developer",
    experience: "1–3 Years",
    location: "Bangalore – Hybrid",
    type: "Full-time",
    overview: "Develop Android and iOS apps.",
    responsibilities: ["Build UI", "Integrate APIs", "Debug"],
    skills: ["React Native", "Flutter"],
  },

  // ⭐ Example BPO job
  {
    id: "bpocall",
    category: "bpo",
    title: "Customer Support Executive",
    experience: "0–2 Years",
    location: "Chennai – On-site",
    type: "Full-time",
    overview: "Handle inbound and outbound customer calls.",
    responsibilities: ["Answer calls", "Customer support", "Issue escalation"],
    skills: ["Communication", "Basic Computer Knowledge"],
  },{
  id: "bpo_dataentry",
  category: "bpo",
  title: "Data Entry Specialist",
  experience: "0–2 Years",
  location: "Chennai – On-site",
  type: "Full-time",
  overview: "Manage and update company records accurately and efficiently.",
  responsibilities: [
    "Enter and update data into systems",
    "Verify accuracy of information",
    "Maintain confidentiality of records"
  ],
  skills: ["Typing Speed", "Attention to Detail", "MS Office"]
}
,
  {
  id: "bpo_billing",
  category: "bpo",
  title: "Medical Billing Associate",
  experience: "1–3 Years",
  location: "Chennai – On-site",
  type: "Full-time",
  overview: "Handle medical billing processes and claim submissions.",
  responsibilities: [
    "Process medical claims",
    "Manage denials and re-submissions",
    "Coordinate with insurance providers"
  ],
  skills: ["RCM Knowledge", "Attention to Detail", "Basic Excel"]
  },
  {
  id: "bpo_voice",
  category: "bpo",
  title: "Voice Process Specialist",
  experience: "0–3 Years",
  location: "Chennai – On-site",
  type: "Full-time",
  overview: "Handle voice-based customer communication.",
  responsibilities: [
    "Manage inbound and outbound calls",
    "Provide voice-based support",
    "Document customer interactions"
  ],
  skills: ["Fluent English", "Communication Skills"]
},



  // ⭐ Example Robotics job
  {
    id: "automationeng",
    category: "robotics",
    title: "Automation Engineer",
    experience: "2–5 Years",
    location: "Hyderabad – On-site",
    type: "Full-time",
    overview: "Work on industrial automation solutions.",
    responsibilities: ["PLC programming", "Robot arm testing"],
    skills: ["Robotics", "Automation", "Sensors"],
  },
  {
  id: "robotics_engineer",
  category: "robotics",
  title: "Robotics Engineer",
  experience: "1–4 Years",
  location: "Chennai – On-site",
  type: "Full-time",
  overview: "Design, build, and maintain robotic systems.",
  responsibilities: [
    "Develop robotic systems",
    "Test and troubleshoot hardware",
    "Collaborate with automation teams"
  ],
  skills: ["Python/C++", "Robotics Frameworks", "Problem Solving"]
},
{
  id: "automation_technician",
  category: "robotics",
  title: "Automation Technician",
  experience: "1–3 Years",
  location: "Chennai – On-site",
  type: "Full-time",
  overview: "Maintain and troubleshoot automation equipment.",
  responsibilities: [
    "Install automation components",
    "Troubleshoot system issues",
    "Assist in maintenance and testing"
  ],
  skills: ["Technical Knowledge", "Troubleshooting", "Electrical Basics"]
},
{
  id: "ai_robotics_dev",
  category: "robotics",
  title: "AI & Robotics Developer",
  experience: "1–3 Years",
  location: "Chennai – Hybrid",
  type: "Full-time",
  overview: "Develop AI-driven robotics applications.",
  responsibilities: [
    "Build intelligent robotics software",
    "Integrate sensors and automation",
    "Train and fine-tune AI models"
  ],
  skills: ["Python", "Machine Learning", "ROS"]
}


];

const [selectedRole, setSelectedRole] = useState("Information Technology");
      const jobListRef = useRef(null);

  return (
    <div>
      <div className={style.intro}>
        <div className={style.introContent1}>
          <h1 className={style.title}>Join Our Team</h1>
          <p className={style.para1}>
            At Welfare Healthtech, we believe great people create great results.
            We are always searching for passionate and driven individuals.
            Our team values skill, dedication, and a strong work ethic.
            We strive to build an environment where talent can grow.
            Join us and be part of a purpose-driven organization.
          </p>
          <button onClick={() => {jobListRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }} className={style.viewJob}>View Jobs</button>
        </div>
      </div>

      <div ref={jobListRef} className={style.jobs}>
                  <h2>WE OFFERED</h2>
        <div className={style.offerList}>
  <div className={style.offered} onClick={() => {setActiveCategory("it");setSelectedRole("Information Technology"); scrollToExplore} }>
    <h5>Information Technology</h5>
  </div>

  <div className={style.offered} onClick={() => {setActiveCategory("bpo");setSelectedRole("Business Process Outsourcing (BPO)");scrollToExplore}}>
    <h5>Business Process Outsourcing (BPO)</h5>
  </div>

  <div className={style.offered} onClick={() => {setActiveCategory("robotics");setSelectedRole("Robotics & Automation");scrollToExplore}}>
    <h5>Robotics & Automation</h5>
  </div>
</div>
      </div>

      <div className={style.vacancy}>
        <h2 className={style.roleTitle}>{selectedRole}</h2><br/>

        {/* ⭐ If NO job selected → show job list */}
        {selectedJob === null && (
          <div className={style.roles}>
            {jobs
                .filter((job) => job.category === activeCategory)
                .map((job) => (
              <div
                key={job.id}
                className={style.role}
               
              >
                <div className={style.innerRole}>
                <h3><b>{job.title}</b></h3>
                <p><b>Experience</b>:{job.experience}</p>
                <h4>Skills</h4>
                 <ul>
                    {job.skills.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul><br/>
                <button onClick={() => setSelectedJob(job.id)}>More</button>
              </div></div>
            ))}
          </div>
        )}

        {/* ⭐ If job selected → show job details here */}
        {selectedJob !== null && (
          <div className={style.roles1}>
            {jobs
              .filter((job) => job.id === selectedJob)
              .map((job) => (
                <div key={job.id} className={style.jobBox}>
                  <h2>{job.title}</h2>

                  <p><b>Location:</b> {job.location}</p>
                  <p><b>Experience:</b> {job.experience}</p>
                  <p><b>Type:</b> {job.type}</p>

                  <h4>Overview</h4>
                  <p>{job.overview}</p>

                  <h4>Responsibilities</h4>
                  <ul>
                    {job.responsibilities.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul><br/>

                  <h4>Skills Required</h4>
                  <ul>
                    {job.skills.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                  <br/>
                <div className={style.applybtn}>
                  <button className={style.button} onClick={() => setSelectedJob(null)}>
                    ← Back
                  </button>
                  <button className={style.button} onClick={toApply}>
                    Apply
                  </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
