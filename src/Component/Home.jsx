
import React from "react" ;
import Navpage from "./Navpage";
import Heropage  from "./heropage";
import About from "./About";
import Footer from "./Footer";
export default function Home(){
    return(
        <div>
            <Navpage/>
            <Heropage/>
           <About/>
           <Footer/>
        </div>
    )
}