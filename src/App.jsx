import Tooltip from "./components/Tooltip";

const App = () => {
  return (
    <div className="container">
      <Tooltip infoText="Click here to submit your form!">
        <button className="btn" type="button">
          Submit
        </button>
      </Tooltip>
    </div>
  );
};

export default App;
