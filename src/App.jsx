import { useEffect, useState } from "react";
import GameHeader from "./components/GameHeader"
import Card from "./components/Card"
import WinMessage from "./components/WinMessage";
import { useGameLogic } from "./hooks/useGameLogic";
console.log("Hi")
const cardValues = [
  "🍎", "🍌", "🍓", "🍉", "🍍", "🍇", "🍒", "🍋",
  "🍎", "🍌", "🍓", "🍉", "🍍", "🍇", "🍒", "🍋"
]

function App() {
 const {cards, score, moves, handleCardClick, initializeGame,isGameComplete} = useGameLogic(cardValues);

return (
<div className="app">
  <GameHeader score={score} moves={moves} onReset={initializeGame} />
  {isGameComplete && <WinMessage moves={moves}/>}
<div className="cards-grid">
{
  cards.map((card) => (
    <Card card={card} key={card.id} onclick={handleCardClick}/>
  ))
}

</div>
</div>
)  
}

export default App
