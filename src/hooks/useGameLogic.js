
import { useEffect, useState } from "react";
export const useGameLogic =(cardValues)=>{
     const [cards, setCards] = useState([]);
      const [flippedCards, setFlippedCards] = useState([]);
      const [matchedCards, setMatchedCards] = useState([]);
      const [score, setScore] = useState(0);
      const [moves, setMoves] = useState(0);
      const[isLocked, setIsLocked] = useState(false); // to prevent looking more than 2 cards 
    
    // Shuffle Array
    const shuffleArray = (array) => {
      const shuffled =[...array];
      for(let i = shuffled.length -1 ; i > 0; i--){
        const j = Math.floor(Math.random() * (i+ 1));
        [shuffled[i], shuffled[j]] =[shuffled[j], shuffled[i]] 
      }
      return shuffled;
    }
    
      const initializeGame=  () => {
    
    const shuffled = shuffleArray(cardValues);
    
        //initial card 
       const finalCards = shuffled.map((value, index) =>({
        id : index,
        value,
        isFlipped :false ,
        isMatched : false 
       }));
       setCards(finalCards);
       setMoves(0);
       setScore(0);
       setFlippedCards([]);
       setMatchedCards([]);
       setIsLocked(false);
      };
    
      useEffect(() =>{
        initializeGame();
      }, []);
    
      const handleCardClick = (card)=>{
        if(card.isFlipped || card.isMatched || isLocked ){
          return;
        } 
        const newCards = cards.map((c)=>{
          if (c.id === card.id) {
            return {...c, isFlipped: true};
          } else {
            return c
          }
        });
        setCards(newCards);
    
        // flipped card for matching 
        const newFlippedCard = [...flippedCards, card.id]; // only 2 cards 
    
        setFlippedCards(newFlippedCard);
    
        // Check for cards match 
        if (flippedCards.length === 1) {
          setIsLocked(true);
          const firstCard = cards[flippedCards[0]];
    
          // same value i.e card values are same 
          if(firstCard.value === card.value){
            setScore((prev)=> prev+1);
            setTimeout(()=>{
               setMatchedCards((prev)=> [...prev, firstCard.id, card.id]); // all matched cards 
             // to prevent stale values no need of new variable, use prev callback function instead 
               setCards((prev) => prev.map((c)=>{
                if (c.id === card.id || c.id===firstCard.id) {
                  return {...c, isMatched: true};
                } else {
                  return c;
                }
              }));
              setFlippedCards([]);
              setIsLocked(false);
    
            },500)
           
    
            
          } else { 
            // not same card values -> from newCards array iterate all cards and match the one present in newflipedcard if present then isFlipped property is back to false 
            
            setTimeout(()=>{
              const flippedBackCard = newCards.map((c)=>{
              if(newFlippedCard.includes(c.id) || c.id === card.id){
                return {...c,isFlipped: false};  
              } else {
                return c;
              }
            });
            setCards(flippedBackCard);
            setFlippedCards([]);  
            setIsLocked(false);
          },1000)
            
            
          }
            
        }
    
        // onclick increment moves 
        setMoves((prev) => prev+1);
    
    
      }
    
      const isGameComplete = matchedCards.length === cardValues.length ;
 return {cards, score, moves, isGameComplete, initializeGame, handleCardClick}
}