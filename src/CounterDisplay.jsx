import React from 'react';
import IncrementButton from './Increment';
import DecrementButton from './Decrement';
import ResetButton from './Reset';

function CounterDisplay({ count, setCount }) {
  return (
    <div>
    <h2>Current Count = {count}</h2>
    <IncrementButton setCount= {setCount}/>
    <DecrementButton setCount= {setCount}/>
    <ResetButton setCount= {setCount}/>
  </div>
  );
}

export default CounterDisplay;