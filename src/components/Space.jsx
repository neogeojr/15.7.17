import { useState, useEffect, useRef } from "react";
import Star from "./Star.jsx";
import "../index.css";

function Space() {
  const STAR_SIZE = 35;
  const INTERVAL_MS = 2500;

  const [stars, setStars] = useState([]);
  const nextIdRef = useRef(1);

  const destroyStar = (id) => {
    setStars((prev) => prev.filter((star) => star.id !== id));
  };

  useEffect(() => {
    const newStar = () => {
      const newStar = {
        // Date.now() + random better for id?
        id: nextIdRef.current++,
        position: {
          x: (window.innerWidth - STAR_SIZE) * Math.random(),
          y: (window.innerHeight - STAR_SIZE) * Math.random(),
        },
      };

      setStars((prevStars) => [...prevStars, newStar]);
    };

    const intervalId = setInterval(() => {
      newStar();
    }, INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="space">
      {stars.map((star) => (
        <Star
          key={star.id}
          id={star.id}
          position={star.position}
          destroyStar={destroyStar}
        />
      ))}
    </div>
  );
}

export default Space;
