import React, { useState } from 'react'
import styled from 'styled-components'

let Button = styled.button
`width:150px;
 height:50px;
 color:white;
 background-color:black; 
`
const style={color:"black",backgroundColor:"red"
}

const Counter = () => {
    
    let [count, setCount] = useState(0)  
    function event(){
      setCount(count+1)
    }

  return (
    <div>
        <h2>Click to Unlock Rewards😎 {count} </h2>
        
        <Button onClick={event}>click me</Button>
        {count>=10?( <p style={style}>you unlock 10% discount</p>):(
          <p>Click 10 times to unlock rewards</p>)}
    </div>
  )
}

export default Counter