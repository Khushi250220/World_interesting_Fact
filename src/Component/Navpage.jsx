import React from "react";
import "./Nav.css";

import { Link }from "react-router-dom";
export default function Navpage(){
    return (
        <div className="Navcontainer">
            <h2>WorldAtlas</h2>
            <div className="navsession">
                <Link to="/"> Home</Link>
           <Link to ="/about">About</Link>
           <Link to ="/country">Country </Link>
           <Link to="/contact">Contact</Link>

            </div>
        </div>
    )
}