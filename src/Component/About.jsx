import "./About.css";
import CountryData from '../API/ContentApi.json';
export default function About(){

    return(
    <div className="About-container">
        <div className="heading">
            <h2>
            Here are the interesting Facts <br /> <span>we're proud of</span>    
            </h2>
            </div>
  <div className="cards">
              {CountryData.map((country )=>{
                    const {id ,countryName,capital,population ,interestingFact} =country ;
                    return(
                  <div className="card" key = {id}>

                  <h4 className="country-name">{countryName}</h4>
                <p >
                    <span >Capital : </span>
                {capital}
                </p>
                <p>
                    <span>Population : </span>
                   {population}
                </p>
                <p><span>InterestingFact : </span> 
                 {interestingFact}</p>
                </div>
                    )
                })}
               
            
            </div>
    </div>
    )
}