import React, { use, useEffect, useState } from 'react'

function GridLayout() {

  const [gridArray, setGridArray] = useState(Array(100).fill(null))
  const [secretColor, setSecretColor] = useState(`rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`)
  const [clicks, setClicks] = useState(0)
  const [info, setInfo] = useState("keep serching...")

  useEffect(() => {
    const newGridArray = Array(100).fill(null)
    const randomIndex = Math.floor(Math.random() * 100)
    for(let i = 0; i < gridArray.length; i++){
        if(i === randomIndex)
            newGridArray[i] = secretColor
        else 
            newGridArray[i] = "❌"
    }
    setGridArray(newGridArray)
  }, [secretColor])

console.log(gridArray)
  return (
    <section className='layout'>
        <section className='title'>
            <h1>Find the </h1>
            <h1 style={{color: secretColor}}>Secret color!</h1>
            <div id='carre' style={{backgroundColor: secretColor}}></div>
        </section>

        <section className='grid-layout'>
            {gridArray.map((cell, index) => (
                gridArray[index] === "❌" ? <div key={index} className='cell' onClick={() => setClicks(clicks + 1)}>❌</div> : <div key={index} className='cell' style={{backgroundColor: cell}} onClick={() => setClicks(clicks + 1)}></div>
            ))}
        </section>

        <section className='infos'>
            <div className='clicks'>            
                <h2>clicks: </h2>
                <h2>{clicks}</h2>
            </div>

            <p className='info' style={{color: secretColor}}>{info}</p>
        </section>
    </section>
  )
}

export default GridLayout