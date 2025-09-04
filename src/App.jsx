import ExUseState from "./pages/ExUseState";
import ExUseEffect from "./pages/ExUseEffect";
import ExUseRef from "./pages/ExUseRef";
function App() {
  return (
    <>
    <div className="flex flex-col items-center justify-around gap-4 p-4">
      <ExUseState />
      <ExUseEffect />
      <ExUseRef />
      </div>
    </>
  );
}
export default App;
