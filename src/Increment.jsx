import React from 'react';

function IncrementButton({ setCount }) {
  return <button onClick={() => setCount(prev => prev + 1)}>+</button>;
}
export default IncrementButton;