// const Task=(props)=>{
//     return(<div>

// <h3>{props.title}</h3>
// <p>{props.description}</p>
// <p>{props.isCompleted?'Done':'Not yet'}</p>

//     </div>)
// }
// деструктуризація
const Task = ({ title, description, isCompleted }) => {
  return (
 <div className="flex justify-center mt-10">
  <div
    className={`max-w-md rounded-xl border p-4 shadow-sm ${
      isCompleted ? "bg-green-50 border-green-300" : "bg-white border-gray-200"
    }`}
  >
    <h3 className="text-lg font-semibold text-gray-800 mb-2">
      Task: {title}
    </h3>

    <h2 className="font-semibold">Description:</h2>
    <p className="text-gray-600 mb-2 max-w-sm break-words">
      {description}
    </p>

    <p className="text-sm">
      <strong>Status: </strong>
      <span
        className={
          isCompleted
            ? "text-green-600 font-bold"
            : "text-amber-600 font-bold"
        }
      >
        {isCompleted ? "Done ✅" : "Not yet ⏳"}
      </span>
    </p>
  </div>
</div>
  );
};

export default Task;

