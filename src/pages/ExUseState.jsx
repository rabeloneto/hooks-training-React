import { useState } from "react";
export default function ExUseState() {
  //useState
  const [state, setState] = useState(0);
  const addUse = () => {
    setState((e) => e + 1);
  };

  const subUse = () => {
    setState((e) => e - 1);
  };
  const multUse = () => {
    setState((e) => e * e);
  };
  const dividUse = () => {
    setState((e) => e / 2);
  };
  return (
    <div className="flex flex-col items-center bg-blue-200 shadow-xl rounded-2xl p-4 w-full max-w-md">
      <h1 className="text-3xl font-bold text-center text-blue-800 border-b-2 border-blue-400 pb-2 mb-4">
        <span className="text-4xl text-blue-700">Hook:</span> useState
      </h1>

      <span className="text-lg font-medium text-gray-700 mb-2">
        Definition:
      </span>
      <p className="text-center text-gray-600 mb-4">
        It's like declaring a variable, but with{" "}
        <span className="font-semibold text-blue-700">reactive memory</span> for
        the UI.
      </p>

      <p className="text-lg font-medium text-gray-700 mb-2">Example:</p>
      <div className="flex flex-col items-center gap-3 mt-2 w-full">
        <span className="text-xl font-semibold text-gray-800">
          Number: {state}
        </span>

        <div className="grid grid-cols-2 gap-3 w-full">
          <button
            onClick={addUse}
            className="px-4 py-2 bg-blue-400 hover:bg-blue-600 text-white rounded-lg shadow transition"
          >
            Add
          </button>
          <button
            onClick={subUse}
            className="px-4 py-2  bg-blue-400 hover:bg-blue-600 text-white rounded-lg shadow transition"
          >
            Sub
          </button>
          <button
            onClick={multUse}
            className="px-4 py-2 bg-blue-400 hover:bg-blue-600   text-white rounded-lg shadow transition col-span-2"
          >
            Multiply by itself
          </button>
          <button
            onClick={dividUse}
            className="px-4 py-2 bg-blue-400 hover:bg-blue-600   text-white rounded-lg shadow transition"
          >
            Divide by 2
          </button>
          <button
            onClick={() => setState(0)}
            className="px-4 py-2 bg-blue-400 hover:bg-blue-600  text-white rounded-lg shadow transition"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
