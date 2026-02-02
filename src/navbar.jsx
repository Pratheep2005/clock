// import React from "react";
// import './app.css';
// const Navbar = () => {

//     const myprojects=[{
        
//     }]
//   return (
//     <nav>
//       <h1 style={{ color: "blue" }}>Omega</h1>
//       <ul style={{ display: "flex", listStyle: "none", gap: "20px" }}>
//         <li style={{ cursor: "pointer" }}>Home</li>
//         <li style={{ cursor: "pointer" }}>About</li>
//         <li style={{ cursor: "pointer" }}>Card</li>
//         <li style={{ cursor: "pointer" }}>Contact</li>
//       </ul>
//     </nav>
//   );
// };

// export default Navbar;


// import React, { useState } from 'react'

// function Navbar() {
//   const[count,setcount]=useState(0);
//   function incre(){
//     if(count>=0&&count<10){
//       setcount(count+1)
//     }
//   }
//   function decre(){
//      if(count<=10&&count>0){
//       setcount(count-1)
//     }
//   }
//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={incre}>incre</button>
//       <button onClick={decre}>decre</button>
//     </div>
//   )
// }

// export default Navbar

// import React, { useState } from 'react';

// function Navbar() {
//   const [modify, setModify] = useState("");

//   const newFunc = (e) => {
//     setModify(e.target.value);
//   };

//   return (
//     <div>
//       <input type="text" placeholder="Check in it" onChange={newFunc} list="tech-list" value={modify}/>
//       <datalist id="tech-list">
//         <option value="Html" />
//         <option value="Css" />
//         <option value="React" />
//         <option value="JavaScript" />
//         <option value="Node.js" />
//       </datalist>
//       <button onClick={() => alert(`You selected: ${modify}`)}>Run</button>
//     </div>
//   );
// }

// export default Navbar;




import React, { useState, useEffect } from 'react';
import './AnalogClock.css';

function AnalogClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);





  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = hours * 30 + minutes * 0.5;




  const numbers = Array.from({ length: 12 }, (_, i) => {
    const number = i + 1;
    const angle = (number * 30) - 90; 
    const radius = 130; 
    const x = radius * Math.cos((angle * Math.PI) / 180);
    const y = radius * Math.sin((angle * Math.PI) / 180);




    return (
      <div
        key={number}
        className="clock-number"
        style={{
          left: `calc(50% + ${x}px)`,
          top: `calc(50% + ${y}px)`,
        }}
      >
        {number}
      </div>
    );
  });



  
  return (
    <div className="clock">
      <div className="center-point"></div>
      <div className="hand hour" style={{ transform: `rotate(${hourDeg}deg)` }}></div>
      <div className="hand minute" style={{ transform: `rotate(${minuteDeg}deg)` }}></div>
      <div className="hand second" style={{ transform: `rotate(${secondDeg}deg)` }}></div>
      {numbers}
    </div>
  );
}

export default AnalogClock;

