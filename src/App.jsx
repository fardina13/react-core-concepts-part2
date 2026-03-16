import { Suspense, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Counter from './Counter';
import Batsman from './Batsman';
import Users from './Users';
import Friends from './Friends';
import Posts from './Posts';
import Players from './Players'

// const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users")
//   .then(res => res.json());

// const fetchFriends =async()=>{
//   const res = await fetch("https://jsonplaceholder.typicode.com/users");
//   return res.json();
// }

// const fetchPosts = async()=>{
//   const res = await fetch('https://jsonplaceholder.typicode.com/posts');
//   return res.json();
// }

function App() {
  // const friendsPromise = fetchFriends();
  // const postsPromise = fetchPosts();
  const [count, setCount] = useState(0)
  function handleClick(){
    alert('I m clicked')
  }
  const handleClick3 =()=>{
    alert('Clicked 3')
  }
  const handleAdd5 =(num)=>{
    const newNum = num + 5;
    alert(newNum);
  }
  return (
    <>
      <section id="center">
        <h3>React Core Concept 2</h3>
        <Players></Players>

        {/* <Suspense fallback={<h4>Posts are coming ...</h4>}>
            <Posts postsPromise={postsPromise}></Posts>
          </Suspense> */}

        {/* <Suspense fallback={<h3>Loading...</h3>}>
          <Users fetchUsers={fetchUsers}></Users>
        </Suspense> */}

        {/* <Suspense fallback={<h3>Friends are coming for treat...</h3>}>
          <Friends friendsPromise={friendsPromise}></Friends>
        </Suspense> */}

        <Counter></Counter>
        <Batsman></Batsman>
          <div id="btn">
            {/* <button onclick="handleClick()">Click Me</button> */}
          <button onClick={handleClick}>Click Me</button>

          <button onClick={function handleClick2(){
            alert('Clicked 2')
          }}>Click Me 2</button>

          {/* will use this if no parameter is passed  */}
          <button onClick={handleClick3}>Click Me 3</button>

          {/*will use this in special case*/}
          <button onClick={() => alert('Clicked 4')}>Click Me 4</button>

          {/* will use this (will call handler function inside an arrow function)
          if parameter is passed  */}
          <button onClick={() => handleAdd5(10)}>Click Add 5</button>
          </div>
      </section>
    </>
  )
}

export default App
