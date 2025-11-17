import React, { useState } from "react";
import Kartya from "./Kartya";
import "./jatekter.css";
import { kartyaKepek } from "../adatok";

function getRandomCards(arr, count) {
  const result = [];
  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * arr.length);
    result.push(arr[randomIndex]);
  }
  return result;
}

export default function Jatekter() {
  const [randomCards] = useState(() => getRandomCards(kartyaKepek, 25));

  return (
    <div className="jatekter">
      <div className="kartya-kor">
        {randomCards.map((src, i) => (
          <Kartya key={i} src={src} deg={(360 / randomCards.length) * i} />
        ))}
      </div>

      <div className="kozponti-lap">
        <img src="kepek/" alt="kozepső kijelző" />
      </div>
    </div>
  );
}
