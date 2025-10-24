import { BiLike, BiSolidLike } from "react-icons/bi";
import { toast } from "react-toastify";

function Card({ course, liked, setliked }) {
  const finaldesc =
    course.description.length > 100
      ? course.description.substr(0, 100) + "...."
      : course.description;

  function likeHandler() {
    if (liked.includes(course.id)) {
      // If already Liked....
      setliked((prev) => prev.filter((temp) => temp !== course.id));
      toast.warning("Like Removed");
    } else {
      setliked((prev) => [...prev, course.id]);
      toast.success("Liked Successfully");
    }
  }

  return (
    <div className="w-[300px] bg-gray-800 bg-opacity-80 rounded-md shadow-lg overflow-hidden">
      <div className="relative">
        <img src={course.image.url} alt={course.image.alt} />
        <div className="w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-3 2 grid place-items-center">
          <button onClick={() => likeHandler()}>
            {liked.includes(course.id) ? (
              <BiSolidLike fontSize="1.7rem" />
            ) : (
              <BiLike fontSize="1.7rem" />
            )}
          </button>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg leading-6">
          {course.title}
        </h3>
        <p className="mt-2 text-white">{finaldesc}</p>
      </div>
    </div>
  );
}
export default Card;
