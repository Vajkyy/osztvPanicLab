import React from "react";
import "./jatekinfo.css"
import DicsosegTabla from "./DicsosegTabla";

export default function JatekInfo() {
  return (
    <div className="jatekInfo">
      <div className="dicsosegtabla">
        <DicsosegTabla />
      </div>
      <div className="szabalyok">
        <h1>Szabályok</h1>
        <h2>A játék célja</h2>
        <p>Lorem ipsum dolor sit amet</p>
        <h2>A játék menete</h2>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
      </div>
    </div>
  );
}
