import React from "react";
import './App.css';

function Header(){
  return(
    <div>
      <h1>Safwan</h1>
      <h2>Frond-end Developer</h2>
    </div>
  )
}
function About(){
  return(
    <div>
      <p>I am Safwan bin Muhammed, currently persuinng BTech CS & IT from Yenepoya School of Engineering and Technology powered by Kalvium. </p>
    </div>
  )
}

function Projects(){
  return(
    <div>
      <ul>
        <li>Project 1</li>
        <li>Project 2</li>
      </ul>
    </div>
  )
}
function Footer(){
  return(
    <div>
      <p>Email: unknownemail@email.com</p>
      <p>Phone: +91 8520852099</p>
      </div>
  )
}

function App() {
  return (
    <div>
      <Header />
      <About />
      <Projects />
      <Footer />
    </div>
  );
}

export default App;