import { useNavigate } from "react-router-dom";
import style from "./intro.module.css"


function intro(){ 
    const navigate = useNavigate();
    function goToContact() {
    navigate("/contact");
  }
    return(
         <div className={style.intro}>
            <div className={style.introContent}>
                <h1 className={style.title}>Accurate, Reliable, and Compliant Medical Coding Solutions</h1>
                <p className={style.para1}>Welfare Healthtech delivers expert medical coding services with an accuracy rate exceeding 95%, ensuring adherence to the latest industry standards while maximizing reimbursements.</p>
                <button onClick={goToContact}>Get started</button>
            </div>
           
            
        </div>
    )
}
export default intro