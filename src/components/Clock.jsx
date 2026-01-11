import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Clock = ({color}) => {
    const [time, settime] = useState(0)

    useEffect(()=>{
        setInterval(()=>{
            settime(new Date().toLocaleTimeString())
        },1000)
    },[])
  return (
    <div>
        <h1
        style={{color:color,backgroundColor:'black', width:"200px",borderRadius:'5px',objectfit:'cover',textAlign:"center"}}
        >{time}</h1>
    </div>
  )
}

export default Clock