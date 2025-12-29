import { useParams ,NavLink } from "react-router-dom";
import { useEffect, useTransition,useState } from "react";
import { getCountryIndData } from "../API/PostApi";
import "../App.css";
export default function CountryDetail(){
const params = useParams();

 const [isPending ,startTransition] = useTransition()
 const [country,setCountry] = useState() ;


useEffect(()=>{
   startTransition(async()=>{
     const res  = await getCountryIndData(params.id);
     console.log(res);
   if (res.status === 200) {
        setCountry(res.data[0]);
      }

      console.log(Object.keys(res.data[0].name.nativeName));
  
    });
 

},[]);
// return(  
//         <div className="country-card">
//           {country && (
//       <div className="img-card">
//        <img src={country.flags.svg} alt="" />
//         </div>
        
//         <div className="country-info">
//              <p className="country-name">{country.name.official}</p>
//              <p>
//              <span className="span-detail">
//                 Population :
//              </span>
//              {population.toLocaleString()}
//              </p>

//                <p>
//              <span className="span-detail">
//                Region :
//              </span>
//              {region}
//              </p>
//  <p>
//                   <span className="card-description"> Sub Region:</span>
//                   {country.subregion}
//                 </p>

//               <p>
//              <span className="span-detail">
//               Capital  :
//              </span>
//              {capital}
//              </p>
//                <p>
//                   <span className="card-description">Top Level Domain:</span>
//                   {country.tld[0]}
//                 </p>
//                 <p>
//                   <span className="card-description"> Currencies: </span>
//                   {Object.keys(country.currencies)
//                     .map((curElem) => country.currencies[curElem].name)
//                     .join(", ")}
//                 </p>
//                 <p>
//                   <span className="card-description">Languages: </span>
//                   {Object.keys(country.languages)
//                     .map((key) => country.languages[key])
//                     .join(", ")}
//                 </p>

              
//               <div className="country-card-backBtn">
//           <NavLink to="/country" className="backBtn">
        
//             <button>Go Back</button>
//           </NavLink>
//         </div>
          
             
//         </div>
//             )}
//         </div>
      
  


      
      

       
//     )


 return (
    <section className="card country-details-card container">
      <div className="container-card bg-white-box">
        {country && (
          <div className="country-image grid grid-two-cols">
            <img
              src={country.flags.svg}
              alt={country.flags.alt}
              className="flag"
            />
            <div className="country-content">
              <p className="card-title"> {country.name.official} </p>

              <div className="infoContainer">
                <p>
                  <span className="card-description"> Native Names:</span>
                  {Object.keys(country.name.nativeName)
                    .map((key) => country.name.nativeName[key].common)
                    .join(", ")}
                </p>
                <p>
                  <span className="card-description"> Population: </span>
                  {country.population.toLocaleString()}
                </p>
                <p>
                  <span className="card-description"> Region:</span>
                  {country.region}
                </p>
                <p>
                  <span className="card-description"> Sub Region:</span>
                  {country.subregion}
                </p>
                <p>
                  <span className="card-description"> Capital:</span>
                  {country.capital}
                </p>

                <p>
                  <span className="card-description">Top Level Domain:</span>
                  {country.tld[0]}
                </p>
                <p>
                  <span className="card-description"> Currencies: </span>
                  {Object.keys(country.currencies)
                    .map((curElem) => country.currencies[curElem].name)
                    .join(", ")}
                </p>
                <p>
                  <span className="card-description">Languages: </span>
                  {Object.keys(country.languages)
                    .map((key) => country.languages[key])
                    .join(", ")}
                </p>
              </div>
            </div>
          </div>
        )}
        <div className="country-card-backBtn">
          <NavLink to="/country" className="backBtn">
            <button>Go Back</button>
          </NavLink>
        </div>
      </div>
    </section>
  );



}
