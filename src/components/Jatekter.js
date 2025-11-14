import React from 'react'
import Kartya from './Kartya'
import "./jatekter.css"
 
export default function Jatekter() {

    const kartyaKepek = [
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",
        "/kepek/racs.jpg",

    ];
 
    return (
        <div className="jatekter">
            <div className="kartya-kor">
                {kartyaKepek.map((src, i) => (
                    <Kartya
                        key={i}
                        src={src}
                        deg={(360 / kartyaKepek.length) * i}
                    />
                ))}
            </div>
 
            <div className="kozponti-lap">
                <img src="kepek/indulo_piros.jpg" alt="kozepső kijelző" />
            </div>
        </div>
    );
}