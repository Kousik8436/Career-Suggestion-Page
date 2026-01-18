import React from 'react'

function CareerList({careers, onSelectCareer, onBack}) {
  return (
    <div className='container'>
        <button onClick={onBack} className='back-btn'>⬅️ Back to Interests</button>
        <h2>Suggested Careers</h2>
        <ul>
            {
                careers.map((career)=>(
                    <li key={career.id} onClick={()=> onSelectCareer(career)}>
                        <h3>{career.title}</h3>
                        <p>{career.desc}</p>
                    </li>
                ))
            }
        </ul>
    </div>
  )
}

export default CareerList