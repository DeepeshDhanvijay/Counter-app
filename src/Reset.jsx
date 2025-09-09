import React from 'react';
function ResetButton({ setCount }) {
  return <button onClick={() => setCount(0)}>Reset</button>;
}
export default ResetButton;