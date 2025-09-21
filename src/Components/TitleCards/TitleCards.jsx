import React from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'

const TitleCards = () => {
  return (
    <div className='titlecards'>
      <h2>Popular On Netflix</h2>
      <div className='card-list'></div>
      {cards_data.map((card,index)=>{
        return <div className='card' key={index}>
          <img src={card.image}/>
          <p>{card.name}</p>
        </div>
            }) }
        </div>      
  )
}

export default TitleCards
