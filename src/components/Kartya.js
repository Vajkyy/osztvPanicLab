import React from "react";
import "./kartya.css";
 
export default function Kartya({ src, deg }) {
    return (
        <div
            className="kartya"
            style={{
                transform: `rotate(${deg}deg) translate(320px) rotate(95deg)`
            }}
        >
            <img src={src} alt="kartya" />
        </div>
    );
}