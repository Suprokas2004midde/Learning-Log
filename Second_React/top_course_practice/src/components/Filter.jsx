function Filter({ filterData, category, setcategory }) {
  function categoryHandler(title) {
    setcategory(title);
  }

  return (
    <div className="w-11/12 flex flex-wrap justify-center max-w-max space-x-4 gap-y-4 py-4 mx-auto ">
      {filterData.map((data) => {
        return (
          <button
            onClick={() => {
              categoryHandler(data.title);
            }}
            className={`text-lg px-2 py-1 rounded-md font-medium text-white bg-black hover:opacity-50 border-2 transition-all duration-300 ${
              category === data.title
                ? "bg-opacity-60 border-white"
                : "bg-opacity-40 border-transparent"
            }`}
            key={data.id}
          >
            {data.title}
          </button>
        );
      })}
    </div>
  );
}
export default Filter;
