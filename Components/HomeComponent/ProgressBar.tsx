"use client";

import { useEffect, useRef, useState } from "react";

export default function ProgressBar() {
  const [isVisible, setIsVisible] = useState(false);
  const progressRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.4,
      },
    );

    if (progressRef.current) {
      observer.observe(progressRef.current);
    }

    return () => observer.disconnect();
  }, []);
  return (
    <div ref={progressRef} className="w-full">
      <div className="h-2 rounded-full bg-white overflow-hidden">
        <div
          className={`h-full bg-green-500 transition-all duration-1000 ease-out ${
            isVisible ? "w-[63%]" : "w-0"
          }`}
        />
      </div>

      <p className="mt-2 text-center font-semibold">63%</p>
    </div>
  );
}
