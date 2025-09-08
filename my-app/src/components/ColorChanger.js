import React, { useState } from "react";
import ColorBox from "./ColorBox";

function ColorChanger() {
  const [color, setColor] = useState("");

  return (
    <div
    style={{marginBottom: "20px",
        marginLeft: "50px"
    }}>
      <button onClick={() => setColor("red")}>red</button>
      <button onClick={() => setColor("green")}>green</button>
      <button onClick={() => setColor("blue")}>blue</button>
      <button onClick={() => setColor("yellow")}>yellow</button>

      <ColorBox color={color} />
    </div>
  );
}

export default ColorChanger;
