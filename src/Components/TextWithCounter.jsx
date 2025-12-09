import { useState } from "react";

const TextWithCounter = () => {
  const [text, setText] = useState("");

  const length = text.length;
  const isTooLong = length > 20;

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p style={{ color: isTooLong ? "red" : "black" }}>
        You typed {length} characters
      </p>
    </div>
  );
};

export default TextWithCounter;
