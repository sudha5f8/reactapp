import React, { useState } from 'react'

function Funcount() {

    const[count,setCount]=useState(0)
    function finc(){
        setCount(count+1)
    }
function fdec(){
        setCount(count-1)
    }

  return (
    <div>
        <h1>count:{count}</h1>
        <button onClick={finc}>Inc</button>
           <button onDoubleClick={fdec}>Dec</button>
      
    </div>
  )
}

export default Funcount
