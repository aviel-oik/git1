import React, { use, useEffect, useState } from 'react'

function GridLayout() {

  const [gridArray, setGridArray] = useState(Array(100).fill(""))
  const [secretColor, setSecretColor] = useState(`rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`)
  const [randomIndex, setRandomIndex] = useState(Math.floor(Math.random() * 100))
  const [clicks, setClicks] = useState(0)
  const [info, setInfo] = useState("keep serching...")
  const [win, setWin] = useState(false)

  const clickApplication  = (index) => {
    const initGridArray = new Array(100).fill("")
    if(index !== randomIndex && !win){
        setClicks(clicks + 1)
        const newGridArray = [...initGridArray]
        newGridArray[index] = "❌"
        setGridArray(newGridArray)
    }
    else if(index === randomIndex && !win){
        setClicks(clicks + 1)
        const newGridArray = [...initGridArray]
        newGridArray[index] = secretColor
        setGridArray(newGridArray)
        setInfo("you winn !")
        setWin(true)
    }
}

  return (
    <section className='layout'>
        <section className='title'>
            <h1>Find the </h1>
            <h1 style={{color: secretColor}}>Secret color!</h1>
            <div id='carre' style={{backgroundColor: secretColor}}></div>
        </section>

        <section className='grid-layout'>
            {gridArray.map((cell, index) => (
                gridArray[index] === "" ? <div key={index} className='cell' style={{backgroundColor: 'black'}} onClick={() => clickApplication(index)}></div> : 
                gridArray[index] === "❌" ? <div key={index} className='cell' style={{backgroundColor: 'red'}} onClick={() => clickApplication(index)}>❌</div> : <div key={index} className='cell' style={{backgroundColor: secretColor}} onClick={() => clickApplication(index)}> </div>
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