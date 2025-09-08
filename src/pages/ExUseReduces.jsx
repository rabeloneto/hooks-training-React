import { useReducer, useState } from "react";
const reducer = (state, action) => {
  switch (action.type) {
    case "add-task":
      return {
        ...state,
        tasks: [...state.tasks, { name: action.payload, isCompleted: false }],
        tasksCount: state.tasksCount + 1,
      };
    case "toggle-task":
      return {
        ...state,
        tasks: state.tasks.map((item, index) =>
          index === action.payload
            ? { ...item, isCompleted: !item.isCompleted }
            : item
        ),
      };
    case "delete-task":
      return {
        ...state,
        tasks: state.tasks.filter((_, i) => i !== action.payload),
        tasksCount: state.tasksCount - 1,
      };
    default:
      return state;
  }
};
export default function ExUseReducer() {
  const [state, dispatch] = useReducer(reducer, { tasks: [], tasksCount: 0 });
  const [inputValue, setInputValue] = useState("");
  return (
    <div className="flex flex-col items-center bg-blue-200 shadow-xl rounded-2xl p-4 w-full max-w-md">
      <h1 className="text-3xl font-bold text-center text-blue-800 border-b-2 border-blue-400 pb-2 mb-4">
        <span className="text-4xl text-blue-700">Hook:</span> useReducer
      </h1>

      <span className="text-lg font-medium text-gray-700 mb-2">
        Definition:
      </span>
      <p className="text-center text-gray-600 mb-4">
        It's like useState but for more{" "}
        <span className="font-semibold text-blue-700">complex</span> for states.
      </p>

      <p className="text-lg font-medium text-gray-700 mb-2">Example:</p>
      <div className="flex flex-col items-center gap-3 mt-2 w-full">
        <input
          className="bg-white border"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
        className="px-4 py-2 bg-blue-400 hover:bg-blue-600   text-white rounded-lg shadow transition col-span-2"
          onClick={() => {
            dispatch({ type: "add-task", payload: inputValue });
            setInputValue("");
          }}
        >
          Add
        </button>
        {state.tasks.map((task, index) => (
          <div className="flex flex-row gap-1">
            <p
              onClick={() => dispatch({ type: "toggle-task", payload: index })}
              className={task.isCompleted ? "line-through" : "none"}
            >
              {task.name}
            </p>
            <button
              onClick={() => dispatch({ type: "delete-task", payload: index })}
              className="bg-red-300 w-10 border"
            >
              X
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
