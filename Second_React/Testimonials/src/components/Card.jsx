import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";


function Card(props) {
  let review = props.review;
  return (
    <div className="flex flex-col md:relative">
      <div className="absolute top-[-7rem] z=[10] mx-auto">
        <img
          className="aspect-square rounded-full w-[140px] h-[140px] z-25"
          src={review.image}
          alt="review.name"
        />
        <div className="w-[140px] h-[140px] bg-violet-500 rounded-full absolute top-[-6px] left-[10px] z-[-10]"></div>
      </div>
      <div className="text-center mt-7">
        <p className="font-bold text-2xl capitalize">{review.name}</p>
      </div>
      <div className="text-center mt-7">
        <p className="text-violet-300 uppercase text-sm">
          {review.special_feature}
        </p>
      </div>
      <div className="text-violet-300 mt-5 mx-auto">
        <FaQuoteRight />
      </div>
      <div className="text-center mt-4 text-slate-500">
        {review.description}
      </div>
      <div className="text-violet-300 mt-5 mx-auto">
        <FaQuoteLeft />
      </div>
    </div>
  );
}
export default Card;
