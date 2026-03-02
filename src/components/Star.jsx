import { useEffect, useRef } from "react";

const Star = ({ id, position, destroyStar: removeStar }) => {
  const starRef = useRef(null);

  useEffect(() => {
    starRef.current?.focus();
  }, []);

  return (
    <div
      ref={starRef}
      // Included in natural tab order, following DOM order, needed if an element is focusable
      tabIndex="0"
      onClick={() => removeStar(id)}
      style={{ left: position.x, top: position.y }}
      className="star"
    >
      ✶
    </div>
  );
};

export default Star;
