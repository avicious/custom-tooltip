import Tooltip from "./components/Tooltip";

const App = () => {
  return (
    <div className="container">
      <Tooltip infoText="Your order will be placed after the payment is successful">
        <button className="btn">Pay Now</button>
      </Tooltip>
    </div>
  );
};

export default App;
