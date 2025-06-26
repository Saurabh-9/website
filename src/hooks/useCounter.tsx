
import { useEffect, useState } from "react";

/**
 * Simple animated counter for numbers.
 * @param target Target number
 * @param duration Animation duration ms
 * @param step Increment per frame
 * @param active Should animate or stay static
 */
export default function useCounter(target: number, duration = 1000, step = 1, active = true) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) {
      setCount(target);
      return;
    }
    let frame: number;
    let current = 0;
    const increment = () => {
      current += step;
      if (current >= target) {
        setCount(target);
        return;
      }
      setCount(current);
      frame = requestAnimationFrame(increment);
    };
    setCount(0);
    frame = requestAnimationFrame(increment);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, step, active]);

  return count;
}
