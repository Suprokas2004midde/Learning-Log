import { FcLike, FcLikePlaceholder } from "react-icons/fc";
import { toast } from "react-toastify";

function Card({ course, liked, setLiked }) {
  function likedHandler() {
    if (liked.includes(course.id)) {
      //if already liked...
      setLiked((prev) => prev.filter((item) => item !== course.id));
      toast.warning("Like Removed");
    } else {
      setLiked((prev) => [...prev, course.id]);
      toast.success("Liked Successfully");
    }
  }

  return (
    <div className="w-[300px] bg-gray-800 bg-opacity-80 rounded-md shadow-lg overflow-hidden">
      <div className="relative">
        <img src={course.image.url} alt="course" />
        <div className="w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-3 2 grid place-items-center">
          <button onClick={likedHandler}>
            {liked.includes(course.id) ? (
              <FcLike fontSize="1.7rem" />
            ) : (
              <FcLikePlaceholder fontSize="1.7rem" />
            )}
          </button>
        </div>
      </div>
      <div className="p-4">
        <p className="text-white font-semibold text-lg leading-6">
          {course.title}
        </p>
        <p className="mt-2 text-white">
          {course.description.length > 100
            ? course.description.substr(0, 100) + "..."
            : course.description}
        </p>
      </div>
    </div>
  );
}
export default Card;
