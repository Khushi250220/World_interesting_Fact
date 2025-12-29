import { HiArrowRight } from "react-icons/hi";
import "./Heropage.css";
export default function Heropage(){
   return(
    <div className="container">
        <div className="leftbox">
            <h2>Explore the World One Country at a Time</h2>
            <p>Discover the history , culture  , and beauty of every nation .Sort seach and filter through countries to find the detai you need.</p>
        <button>Start Exploring <HiArrowRight /></button>
        </div>
        <div className="rightbox">
            <img src="./public/world.png" alt="" />
        </div>
    </div>
   )
}