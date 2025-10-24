import { useState } from 'react';
import Card from './Card'

function Cards({courses,category}){

    const[liked,setliked] = useState([]);

    const getcourse = ()=>{
        if (category === "All") {
          const Allcourses = [];
          Object.values(courses).forEach((eachitem) => {
            eachitem.forEach((course) => {
              Allcourses.push(course);
            });
          });
          return Allcourses;
        } else {
          return courses[category] || [];
        }
    }
    return (
      <div className="flex flex-wrap justify-center gap-5 mb-4">
        {getcourse().map((course) => {
          return (
            <Card
              key={course.id}
              course={course}
              liked={liked}
              setliked={setliked}
            />
          );
        })}
      </div>
    );
}
export default Cards;