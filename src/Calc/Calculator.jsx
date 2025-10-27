import { useState } from "react";
import './Calculator.css';

const Calculator = () => {
    const [expression, setExpression] = useState('');
    const [result, setResult] = useState('');

    const handleClick = (value) => {
    setExpression((prev) => prev + value);
  };

  const handleClear = () => {
    setExpression('');
    setResult('');
  };

  const handleEvaluate = () => {
    try {
      if (expression.trim() === '') {
        setResult('Error');
        return;
      }
      const evalResult = eval(expression); // Use eval with care
      setResult(String(evalResult));
    } catch {
      setResult('Error');
    }
  };

return(
    <>
    <div className="calculator-container">
        <h2>Calculator</h2>
        <input type="text" value={expression} readOnly />

       <div className="buttons-grid">
        {['7', '8', '9', '+',
          '4', '5', '6', '-',
          '1', '2', '3', '*',
          '0', 'C', '=', '/'
        ].map((btn) => (
          <button
            key={btn}
            onClick={() => {
              if (btn === '=') {
                handleEvaluate();
              } else if (btn === 'C') {
                handleClear();
              } else {
                handleClick(btn);
              }
            }}
          >
            {btn}
          </button>
        ))}
      </div>
        <div className="result">{result}</div>
    </div>
    </>
)

}

export default Calculator;