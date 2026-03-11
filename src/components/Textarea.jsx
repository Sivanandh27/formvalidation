import { useState } from "react";

function TextareaExample() {
  const [text, setText] = useState("");
 

  const handleClick = () => {
    setOutput(text);
  };

  return (
    <div>
      <h2>Textarea Example</h2>

      <textarea
        rows="5"
        cols="40"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>

      <br /><br />

      <button style={{ backgroundColor:" #2563eb", color:"white",border:"none",padding:"10px"}}onClick={handleClick}>Submit</button>

     
    </div>
  );
}

export default TextareaExample;