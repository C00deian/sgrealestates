import { useEffect, useRef, useState } from "react";

export default function Reveal({
  children,
  className = "",
  initialClass = "translate-y-[20%] opacity-0",
  activeClass = "translate-y-0 opacity-100",
  delayClass = "delay-100",
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transform transition-all duration-[650ms] ease-[ease] ${delayClass} ${
        visible ? activeClass : initialClass
      }`}
    >
      {children}
    </div>
  );
}
