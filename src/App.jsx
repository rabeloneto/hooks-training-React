import ExUseState from "./pages/ExUseState";
import ExUseEffect from "./pages/ExUseEffect";
import ExUseRef from "./pages/ExUseRef";
import ExUseReducer from "./pages/ExUseReduces";

function App() {
  return (
    <>
      <div className="flex flex-col items-center justify-around gap-4 p-4">
        <ExUseState />
        <ExUseEffect />
        <ExUseRef />
        <ExUseReducer />
      </div>
    </>
  );
}
export default App;
