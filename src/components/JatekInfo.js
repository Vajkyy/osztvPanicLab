import React from "react";
import "./jatekinfo.css";
import DicsosegTabla from "./DicsosegTabla";
import Szabalyok from "./Szabalyok";

export default function JatekInfo() {
  return (
    <div className="jatekInfo">
      <div className="dicsosegtabla">
        <h1>DicsosegTabla</h1>
        <DicsosegTabla />
      </div>
      <div className="szabalyok">
        <h1>Szabályok</h1>
        <Szabalyok />
      </div>
    </div>
  );
}
