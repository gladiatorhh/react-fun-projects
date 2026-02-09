import { useState } from "react";

import Header from "./components/Header.jsx";
import Results from "./components/Results.jsx";
import UserInputs from "./components/UserInputs.jsx";
const INITIAL_STATE = {
  initialInvestment: "",
  annualInvestment: "",
  expectedReturn: "",
  duration: "",
}

function App() {
  const [investmentParameters, setInvestmentParameters] = useState(INITIAL_STATE);
  const inputIsValid = investmentParameters.duration >= 1;

  function inputsChangeHandler(event, parameter) {
    setInvestmentParameters(parameters => {
      return { ...parameters, [parameter]: parseInt(event.target.value) };
    });
  };

  return (
    <>
      <Header />
      <UserInputs onChange={inputsChangeHandler} values={investmentParameters} />
      {inputIsValid ? <Results values={investmentParameters} /> : <p className="center">Please enter a duration greater than zero.</p>}
    </>
  )
}

export default App
