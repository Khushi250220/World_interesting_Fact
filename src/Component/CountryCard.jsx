import "../App.css";
import { NavLink } from "react-router-dom";
export default function CountryCard({country}){
   
        const {flags ,name ,population , region ,capital} =country ;

      return(  
        <div className="country-card">
       
      <div className="img-card">
       <img src={flags.svg} alt="" /> </div>
        
        <div className="country-info">
             <p className="country-name">{country.name.common}</p>
             <p>
             <span className="span-detail">
                Population :
             </span>
             {population.toLocaleString()}
             </p>

               <p>
             <span className="span-detail">
               Region :
             </span>
             {region}
             </p>
              <p>
             <span className="span-detail">
              Capital  :
             </span>
             {capital[0]}
             </p>
             
           < NavLink  className = "navlink"to = {`/country/${name.common}`}>
            <button>Read More</button>
           </NavLink>
             
        </div>
        </div>
      
  


      
      

       
    )
}