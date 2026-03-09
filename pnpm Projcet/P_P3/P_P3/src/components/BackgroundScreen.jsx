import { useEffect, useState } from "react";

export default function BackgroundScreen() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Background screen ACTIVE");
    return () => console.log("Background screen HIDDEN");
  });

  return <p>Hidden screen state: {count}</p>;
}
