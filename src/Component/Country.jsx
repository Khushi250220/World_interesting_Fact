import { useEffect, useState, useTransition } from "react"
import { getCountryData } from "../API/PostApi";
import CountryCard from "./CountryCard";

export default function Country(){
 const [isPending ,startTransition] = useTransition()
 const [countries,setCountries] = useState([]) ;


useEffect(()=>{
   startTransition(async()=>{
     const res  = await getCountryData();
     console.log(res);
       setCountries(res.data) ;
    });
 

},[]);
  


    return <section className="country-section">
 <ul  className="grid-four-col">
{countries.map((curCountry ,idx)=>{
     return <CountryCard country={curCountry} key ={idx}/>;
})}
 </ul>
    </section>
}