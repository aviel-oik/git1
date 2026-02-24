import React from 'react'

function GridLayout() {

  const gridArray = Array(100).fill(null)

  return (
    <section className='layout'>
        <section className='title'>
            <h1>Find the </h1>
            <h1>Secret color!</h1>
            <div id='carre'></div>
        </section>

        <section className='grid-layout'>
            {gridArray.map((cell, index) => (
                <div key={index} className='cell'></div>
            ))}
        </section>

        <section className='infos'>
            <div className='clicks'>            
                <h2>clicks: </h2>
                <h2>123</h2>
            </div>

            <p className='info'>...</p>
        </section>
    </section>
  )
}

export default GridLayout