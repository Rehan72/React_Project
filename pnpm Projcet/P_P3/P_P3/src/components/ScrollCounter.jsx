import { useEffect, useState, useEffectEvent } from "react";

export default function ScrollCounter() {
  const [count, setCount] = useState(0);

  // Fresh state inside scroll without re-binding
  const onScroll = useEffectEvent(() => {
    console.log("Live count:", count);
  });

  useEffect(() => {
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button onClick={() => setCount(c => c + 1)}>
      Increase Count ({count})
    </button>
  );
}
