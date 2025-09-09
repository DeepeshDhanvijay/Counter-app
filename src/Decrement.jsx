import React from 'react';
function DecrementButton({ setCount }) {
  return <button onClick={() => setCount(prev => prev - 1)}>-</button>;
}
export default DecrementButton;