import { useState, useEffect } from "react";
function ExUseEffect() {
  //useEffect
  const [typeSearch, setTypeSearch] = useState("");
  const [apiData, setApiData] = useState([]);
  useEffect(() => {
    const fetchTypes = async () => {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/${typeSearch}`
      );
      const responseJson = await response.json();
      setApiData(responseJson);
    };
    fetchTypes();
  }, [typeSearch]);

  const changeTypeSearch = (typeSearch) => {
    setTypeSearch(typeSearch);
  };
  return (
    <div className="flex flex-col items-center bg-blue-200 shadow-xl rounded-2xl p-4 w-full max-w-md">
      <h1 className="text-3xl font-bold text-center text-blue-800 border-b-2 border-blue-400 pb-2 mb-4">
        <span className="text-4xl text-blue-700">Hook:</span> useEffect
      </h1>
      <span className="text-lg font-medium text-gray-700 mb-2">
        Definition:
      </span>
      <p className="text-center text-gray-600 mb-4">
        It's like a “watchdog” that executes code when{" "}
        <span className="font-semibold text-blue-700">
          something happens in
        </span>{" "}
        the component.
      </p>
      <p className="text-lg font-medium text-gray-700 mb-2">Example:</p>
      <h1 className="text-xl font-semibold text-gray-800 mb-2">{typeSearch}</h1>
      <div className="grid grid-cols-3 gap-3 w-full">
        <button
          onClick={() => changeTypeSearch("posts")}
          className="px-4 py-2  bg-blue-400 hover:bg-blue-600 text-white rounded-lg shadow transition"
        >
          Posts
        </button>
        <button
          onClick={() => changeTypeSearch("comments")}
          className="px-4 py-2  bg-blue-400 hover:bg-blue-600 text-white rounded-lg shadow transition"
        >
          Comments
        </button>
        <button
          onClick={() => changeTypeSearch("todos")}
          className="px-4 py-2  bg-blue-400 hover:bg-blue-600 text-white rounded-lg shadow transition"
        >
          Todos
        </button>
        <button
          onClick={() => changeTypeSearch("photos")}
          className="px-4 py-2  bg-blue-400 hover:bg-blue-600 text-white rounded-lg shadow transition"
        >
          Photos
        </button>
        <button
          onClick={() => changeTypeSearch("albums")}
          className="px-4 py-2  bg-blue-400 hover:bg-blue-600 text-white rounded-lg shadow transition"
        >
          Albums
        </button>
        <button
          onClick={() => changeTypeSearch("users")}
          className="px-4 py-2  bg-blue-400 hover:bg-blue-600 text-white rounded-lg shadow transition"
        >
          Users
        </button>
      </div>

      <div className="mt-4 w-full max-h-64 overflow-auto bg-white rounded shadow p-2">
        {apiData.map((e) => (
          <div>
            <p className="text-blue-600 ">
              Id:
              {e.id}
            </p>
            <p>{e.title ? `title: ${e.title}` : "dont have a title prop"}</p>
            <span className="text-blue-900">
              {e.name ? `name: ${e.name} ` : "dont have name prop"}
            </span>
          </div>
        ))}
      </div>
      <button
        onClick={() => setApiData([])}
        className="px-4 py-2 mt-4 bg-blue-400 hover:bg-blue-600 text-white rounded-lg shadow transition"
      >
        close
      </button>
    </div>
  );
}
export default ExUseEffect;
