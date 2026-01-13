"use client";

import { useState } from "react";
import Display from  "./components/display";
import Keypad from "./components/Keypad";
import History from  "./components/history";

export default function Home() {
  const [input, setInput] = useState<string>("");
  const [history, setHistory] = useState<string[]>([]);

  const handleClick = (value: string) => {
    if (value === "C") {
      setInput("");
      return;
    }

    if (value === "=") {
      try {
        const result = eval(input);
        const record = `${input} = ${result}`;
        setHistory([...history, record]);
        setInput(result.toString());
      } catch {
        setInput("Error");
      }
      return;
    }

    setInput(input + value);
  };

  const clearHistory = () => setHistory([]);

  return (
    <main style={{ padding: 20 }}>
      <h2>Simple Calculator</h2>

      <Display value={input} />
      <Keypad onClick={handleClick} />
      <History history={history} onClear={clearHistory} />
    </main>
  );
}
