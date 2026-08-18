import { useState } from 'react';
import './App.css';

function App() {
  const [typedText, setTypedText] = useState('');
  const [firstNumber, setFirstNumber] = useState('');
  const [secondNumber, setSecondNumber] = useState('');
  const [sum, setSum] = useState('');
  const [error, setError] = useState('');

  const handleAdd = () => {
    const numericPattern = /^-?\d*\.?\d+$/;

    if (!numericPattern.test(firstNumber) || !numericPattern.test(secondNumber)) {
      setError('Please enter numbers only.');
      setSum('');
      return;
    }

    const result = Number(firstNumber) + Number(secondNumber);
    setSum(result.toString());
    setError('');
  };

  const handleClear = () => {
    setTypedText('');
    setFirstNumber('');
    setSecondNumber('');
    setSum('');
    setError('');
  };

  return (
    <div className="app-container">
      <h1>Demo App</h1>

      <label htmlFor="textInput">Type here</label>
      <input
        id="textInput"
        type="text"
        value={typedText}
        onChange={(event) => setTypedText(event.target.value)}
      />

      <p aria-live="polite">{typedText}</p>

      <div className="number-section">
        <div>
          <label htmlFor="firstNumber">First number</label>
          <input
            id="firstNumber"
            type="text"
            inputMode="numeric"
            value={firstNumber}
            onChange={(event) => {
              const nextValue = event.target.value;
              if (nextValue === '' || /^-?\d*\.?\d+$/.test(nextValue)) {
                setFirstNumber(nextValue);
              }
            }}
          />
        </div>

        <div>
          <label htmlFor="secondNumber">Second number</label>
          <input
            id="secondNumber"
            type="text"
            inputMode="numeric"
            value={secondNumber}
            onChange={(event) => {
              const nextValue = event.target.value;
              if (nextValue === '' || /^-?\d*\.?\d+$/.test(nextValue)) {
                setSecondNumber(nextValue);
              }
            }}
          />
        </div>
      </div>

      <div className="button-row">
        <button type="button" onClick={handleAdd}>Add</button>
        <button type="button" onClick={handleClear}>Clear</button>
      </div>

      {error ? <p role="alert">{error}</p> : null}
      {sum ? <p aria-live="polite">{sum}</p> : null}
    </div>
  );
}

export default App;
