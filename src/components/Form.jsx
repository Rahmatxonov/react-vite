import { useState } from 'react';

function Form() {
  const [inputValue, setInputValue] = useState('');

  return (
    <form>
      <input type="text" placeholder="Enter your name..." />
      <button onClick={inputFunc}>Click</button>
    </form>
  );
}

export default Form;
