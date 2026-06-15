// src/App.tsx
import CatInfo from './components/CatInfo/CatInfo';

import CATS from './cats.json';

const APPLICATION_NAME = 'CatStore';

function App() {
  console.log(CATS);

  return (
    <>
      {CATS.map(cat => (
        <CatInfo key={cat.id} cat={cat} />
      ))}
    </>
  );
}

export default App;

// const username1 = 'Mary';
// const username2 = 'Dave';
// return <h1>'Hello React'</h1>;
// return <input></input>;
// return <input />;
// return (
//   <>
//     <p>{username1}</p>
//     <p>{username2}</p>

//     {false}
//     {null}
//     {undefined}
//   </>
// );

/* <div>
        <img
          width="200px"
          src="https://cataas.com/cat/says/Hello"
          alt="Mr. Whiskerson"
        />
        <h3>Mr. Whiskerson</h3>
        <p>whiskerson@catmail.com</p>
        <p>
          Age: <strong>3</strong>
        </p>
        <p>
          Available: <strong>Yes</strong>
        </p>
      </div>

      <div>
        <img
          width="200px"
          src="https://cataas.com/cat/says/Meow"
          alt="Sir Pounce-a-Lot"
        />
        <h3>Sir Pounce-a-Lot</h3>
        <p>pouncealot@catmail.com</p>
        <p>
          Age: <strong>5</strong>
        </p>
        <p>
          Available: <strong>No</strong>
        </p>
      </div>

      <div>
        <img
          width="200px"
          src="https://cataas.com/cat/says/Roar"
          alt="Meowzilla"
        />
        <h3>Meowzilla</h3>
        <p>meowzilla@catmail.com</p>
        <p>
          Age: <strong>2</strong>
        </p>
        <p>
          Available: <strong>Yes</strong>
        </p>
      </div> */
