import { useState } from 'react';
import CounterDisplay from './CounterDisplay';

function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="App" style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>React Counter App</h1>
      <CounterDisplay count={count} setCount={setCount} />
      
    </div>
  );
}
export default App;