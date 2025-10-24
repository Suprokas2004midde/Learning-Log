import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Card from './Card'


function Testimonials(props){

    let review = props.reviews;
    const[index,setindex]=useState(0);

    function leftclickHandler(){
        if(index-1 < 0) setindex(review.length-1);
        else setindex(index-1);
    }
    function rightclickHandler(){
        if(index+1>= review.length) setindex(0);
        else setindex(index+1);
    }
    function surpriseHandler(){
       let number= Math.floor(Math.random() * review.length)
       setindex(number);
    }


    return (
      <div className="w-[85vw] md:w-[700px] bg-white flex flex-col justify-center items-center mt-10 p-10 transition-all duration-700">
        <Card review={review[index]} />
        <div className="flex text-3xl mt-5 gap-3 text-violet-400 font-bold place-content-center">
          <button className="cursor-pointer hover:text-violet-400" onClick={leftclickHandler}>
            <FiChevronLeft />
          </button>
          <button className="cursor-pointer hover:text-violet-400" onClick={rightclickHandler}>
            <FiChevronRight />
          </button>
        </div>
        <div>
          <button className="bg-violet-400 hover:bg-violet-500 transition-all duration-200 cursor-pointer px-10 py-2 rounded-md font-bold text-white text-lg " onClick={surpriseHandler}>
            Surprise
          </button>
        </div>
      </div>
    );
}
export default Testimonials;