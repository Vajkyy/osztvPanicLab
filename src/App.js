import "./App.css";
import JatekInfo from "./components/JatekInfo";
import Jatekter from "./components/Jatekter";

function App() {
  return (
    <div className="App">
      <header className="App-header"></header>
      <article>
        <Jatekter />
        <JatekInfo />
      </article>
    </div>
  );
}

export default App;
