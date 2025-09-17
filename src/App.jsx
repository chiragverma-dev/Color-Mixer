import { useState } from "react";
import "./App.css";
import transparentWings from "./assets/pngegg.png";
function App() {
  const color = JSON.parse(localStorage.getItem('color'))
  const [r, setr] = useState(color && color.r?color.r:0);
  const [g, setg] = useState(color && color.g?color.g:0);
  const [b, setb] = useState(color && color.b?color.b:0);





  const save = ()=>{
 console.log('svaed');
 localStorage.setItem('color',JSON.stringify({r,g,b}))
 
  }

  return (
    <div>
      <h1>Color Combination</h1>
      <div
        className="color-div"
        style={{ backgroundColor: "rgb(" + r + "," + g + "," + b + ")" }}
      >
        <img
          style={{ height: 200, width: 200 }}
          src={transparentWings}
          alt="Transparent wings"
        />
      </div>
      <br />
      <br />
      <label htmlFor="">Red : </label>
      <input
        type="range"
        min={0}
        max={255}
        value={r}
        onChange={(event) => setr(event.target.value)}
      />
      <br />
      <br />
      <label htmlFor="">Green : </label>
      <input
        type="range"
        min={0}
        max={255}
        value={g}
        onChange={(event) => setg(event.target.value)}
      />
      <br />
      <br />
      <label htmlFor="">Blue : </label>
      <input
        type="range"
        min={0}
        max={255}
        value={b}
        onChange={(event) => setb(event.target.value)}
      />
      <br />
      <br />
      <button style={{ fontSize: 10 }}  onClick={save}>Save Colors</button>
    </div>
  );
}

export default App;
