import logo from './logo.svg';
import './App.css';
import Tweet from './Tweet';

function App2() {
  return (
    <div className="app">
      <h1>Hello React!</h1>
        <Tweet name="Alpha" content="This is the first tweet!" likes={10} />
        <Tweet name="Bravo" content="This is the second tweet!" likes={20} />
        <Tweet name="Charlie" content="This is the third tweet!" likes={30} />
        <Tweet name="Delta" content="This is the fourth tweet!" likes={40} />
        <Tweet name="Echo" content="This is the fifth tweet!" likes={50} />   
    </div>
  );
}

export default App2;
