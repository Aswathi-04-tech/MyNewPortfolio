import { useEffect, useRef } from "react";
import { animate } from "animejs";

export default function Loader() {
  const loaderRef = useRef(null);

  useEffect(() => {
    animate(".loader-text", {
      opacity: [0, 1],
      direction: "alternate",
      loop: true,
      duration: 700,
    });

    setTimeout(() => {
      animate(loaderRef.current, {
        translateY: "-100%",
        duration: 1200,
        easing: "ease-in-out-expo",
      });
    }, 2000);
  }, []);

  return (
    <div
      ref={loaderRef}
      className="fixed w-full h-screen bg-black flex items-center justify-center z-50"
    >
      <h1 className="loader-text text-3xl font-bold tracking-widest">
        Loading...
      </h1>
    </div>
  );
}
