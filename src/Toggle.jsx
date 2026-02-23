import { useState } from "react";

export default function Toggle() {
  const [show, setShow] = useState(true);

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setShow(!show)}>
        Toggle Text
      </button>

      <p>{show ? "Hello" : "Goodbye"}</p>
    </div>
  );
}