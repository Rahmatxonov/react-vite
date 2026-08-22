import { useState } from 'react';

import Navbar from '../components/Navbar';

export default function HomePage() {
  const [name, setName] = useState('Ali');
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>{name}</h2>
        <button onClick={() => setName('Javohir')}>Click</button>

        <div className="counter">
          <button onClick={() => setCount(count - 1)} className="btn">
            -
          </button>
          <p className="count">{count}</p>
          <button onClick={() => setCount(count + 1)} className="btn">
            +
          </button>
        </div>
      </div>
    </>
  );
}
