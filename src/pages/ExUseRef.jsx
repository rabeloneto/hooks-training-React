import { useState, useRef, useEffect } from "react";
function ExUseRef() {
  //useRef
  const [refName, setRefName] = useState("");
  const count = useRef(0);
  useEffect(() => {
    count.current = count.current + 1;
  });
  const zeroCount = () => {
    count.current = 0;
  };
  return (
    <div className="flex flex-col items-center bg-blue-200 shadow-xl rounded-2xl p-4 w-full max-w-md">
      <h1 className="text-3xl font-bold text-center text-blue-800 border-b-2 border-blue-400 pb-2 mb-4">
        <span className="text-4xl text-blue-700">Hook:</span> useRef
      </h1>

      <span className="text-lg font-medium text-gray-700 mb-2">
        Definition:
      </span>
      <p className="text-center text-gray-600 mb-4">
        Used to access DOM elements directly or store values that don't trigger/
        <span className="font-semibold text-blue-700">re-rendering</span> when
        they change. It's like a useState that doesn't update the component
      </p>

      <p className="text-lg font-medium text-gray-700 mb-2">Examples:</p>
      <div className="flex flex-col p-2 gap-1">
        <input
          className="w-sm bg-white border"
          value={refName}
          type="text"
          onChange={(e) => setRefName(e.target.value)}
        />
        <p>gugu : {refName}</p>
        <p>count : {count.current}</p>
        <button
          onClick={zeroCount}
          className="px-4 py-2  bg-blue-400 hover:bg-blue-600 text-white rounded-lg shadow transition"
        >
          Zerar count
        </button>
      </div>
    </div>
  );
}
export default ExUseRef;
