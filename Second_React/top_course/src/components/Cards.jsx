import Card from "./Card";
import { useState } from "react";

function Cards({ courses, category }) {
  const [liked, setLiked] = useState([]);

  const getcourses = () => {
    if (category === "All") {
      let Allcourses = [];
      Object.values(courses).forEach((eachitem) => {
        eachitem.forEach((course) => {
          Allcourses.push(course);
        });
      });
      return Allcourses;
    } else {
      return courses[category] || [];
    }
  };

  // const allCourses = Object.values(courses).flat();
  /// The flat() method is a more concise and modern way to combine an array of arrays into a single array.

  return (
    <div className="flex flex-wrap justify-center gap-5 mb-4">
      {getcourses().map((course) => {
        return (
          <Card
            key={course.id}
            course={course}
            liked={liked}
            setLiked={setLiked}
          />
        );
      })}
    </div>
  );
}

export default Cards;
