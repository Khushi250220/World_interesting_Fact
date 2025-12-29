
import "../App.css";
import FooterApi from "../API/Footer.json";

export default function Footer(){

    return(

        <div className="footer-container">
<footer>
            {FooterApi.map((data ,idx)=>{
              const  {icon , title ,details} = data;
              return(
               <div className="footer-box" key  = {idx}>

                <div className="leftfooterbox">
               <img src={icon}  className="footer-icon" />
                </div>
                <div className="rightfooterbox">
                    <span>{title}</span>{details}
                </div>
            </div>
              )
            })}
           </footer>
        </div>
    )
}