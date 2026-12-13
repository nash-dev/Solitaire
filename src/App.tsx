import { Suspense, useEffect, useRef, useState } from 'react'
import './App.css'
import BackOfCard from './assets/deck/Back_of_Card.svg'
import AceSpades from './assets/deck/Spades/A_Spades.svg'
import './Deck_TS'
//import dec from 'Desk.js'
import { default as SoltaireLogo } from './assets/deck/Solitaire_logo.svg'
import { dataFile } from './Deck_TS'

// Test Table for Display Card Listing
/*
function CardDeckfor28CardDealtTable()
{
  return (
    <div className='counter'>
  <table>
  {
  dataFile.map((card) =>
    <tr>
      <td>
        <img  src=''></img>
      </td>
      <td>{card.imgLink}</td>
    </tr>
  )
}
  </table>
</div>
  );
}
*/

function App() {
  const [nextCard, setCount] = useState(0)
  const sourceRef = useRef(null)
  //Declare deck into with 52objects in deck to be call Done in Deck_TS.tsx created an interface Deck with properties id, name and imgLink 
  //const id = dataFile.map(d => d.id)
  //const name = dataFile.map(de => de.name);
  const imageLink = dataFile.map(di => di.imgLink)
  const imageLinkAceSpades = () =>{
    const  imageL = imageLink.find(item => item.includes("A_Spades.svg"))
    return imageL
  }
  //----Sort into Shapes 13 per shape-----
  //Return all Hearts in a method to call for Storing in Solitaire batches of Shapes
  //Store the 4 shapes in the form to keep the cards clicked by the player
  /*
  const HeartShapeCards = () =>{
    //const position = name.indexOf("2_Diamonds");
    const HeartShapeCard = imageLink.filter(item => item.includes("Hearts"))
    return HeartShapeCard
  }
  //Return all Spades in a method to call for Storing in Solitaire batches of Shapes
  const SpadeShapeCards = () =>{
    const SpadeShapeCard = name.filter(item => item.includes("Spades"))
    return SpadeShapeCard
  }
  //Return all Diamonds in a method to call for Storing in Solitaire batches of Shapes
    const DiamondsShapeCards = () =>{
    //const position = name.indexOf("2_Diamonds");
    const ShapeCard = name.filter(item => item.includes("Diamonds"))
    return ShapeCard
  }
  //Return all Clubs in a method to call for Storing in Solitaire batches of Shapes
    const ClubsShapeCards = () =>{
    //const position = name.indexOf("2_Diamonds");
    const ShapeCard = name.filter(item => item.includes("Clubs"))
    return ShapeCard
  }*/
  //Button to Start New Game
  //const [start, SetStart] = useState(0);
  const [getSeconds, SetTime] = useState(0);
  const [isRunning, SetIsRunning] = useState(false);
  const secondDis = Math.max(0, getSeconds % 60);
  //Button to Start Timer
  useEffect(() => {
  let interval=0;
  if(isRunning===true){
    interval = setInterval(() => {
      SetTime((prevSeconds) => prevSeconds + 1)
    },1000);
  }
  return () => clearInterval(interval!)
    },[isRunning]
  );
  //SetTimer to Start Game
  const handleStartGame = () =>{
    SetIsRunning(true);
  }
  // Set Timer to Stop Game
  const handleStopGame = () =>{
    SetIsRunning(false);
    SetTime(0);
    setCount(0);
  }
  //Sort into Black Colors so we can call for each alternative when dragging over columns
  /*
  const GroupInBlackCards = () =>{
    const Spades = name.filter(item => item.includes("Spades"));
    const Clubs = name.filter(item => item.includes("Clubs"));
    return Spades && Clubs
  }
  //Sort into Red Colors
  const GroupInRedCards = () =>{
    //const position = name.indexOf("2_Diamonds");
    const HeartShapeCard = name.filter(item => item.includes("Hearts"))
    return HeartShapeCard
  }*/
  //Insert into shuffle method to. Most likely Math.random function to shuffle the pack
  const drawOneRandomNumberfrom1to53 = (min:number, max:number) =>{
    //const randomHeart = dataFile.map(item => item.imgLink.includes("Heart"));
    //max = dataFile.map(item => item.id = 52);
    //min = dataFile.map(item => item.id = 1);
    const returnRandomCard = Math.floor(Math.random() * (max -min) +min);
    return returnRandomCard;
  }
  const drawTwoRandomNumberfrom1to53LessDraw1 = (min:number, max:number) =>{
    const returnRandomCard = Math.floor(Math.random() * (max -min) +min);
    return returnRandomCard;
  }

  const draw1 = drawOneRandomNumberfrom1to53(1,53);
  const resultId = dataFile.find(d => d.id === draw1)
  const draw2 = drawTwoRandomNumberfrom1to53LessDraw1(1,53);
  const handledrawTwo = () =>{
    if(draw1!=draw2)
    {
    return draw2
    }
  }
  const draw2less1 = handledrawTwo();
  const resultId2 = dataFile.find(d=> d.id === draw2less1)  
/* events fired on the draggable target */

useEffect(() =>{
  console.log(sourceRef.current)
},[])
const source = document.getElementById("draggable");
console.log(document.getElementById("source"));

source?.addEventListener("drag", () => {
  console.log("dragging");
});

source?.addEventListener("dragstart", (event) => {
  // store a ref. on the dragged elem
  const dragged = event.target;
  return dragged;
});

source?.addEventListener("dragend", (event) => {
  // reset the transparency
  event.target?.removeEventListener;
});

const target = document.querySelector("#target");
target?.addEventListener("dragover", (ev) => {
  console.log("dragOver");
  ev.preventDefault();
});

const drop = (ev:React.DragEvent<HTMLDivElement>) => {
  console.log("Drop");
  ev.preventDefault();
  // Get the data, which is the id of the source element
  const data = ev.dataTransfer.getData("drop-target");
  const source = document.getElementById(data);
  console.log(document.getElementById('source'));
  if(source)
  {
    target?.appendChild(source)
    console.log("Drop2");
  }
};
const [ dragOver, setDragOver ] = useState(false); 
const handleDragOverStart = () => setDragOver(true);

const handleDragOverEnd = () => setDragOver(false);
const handleDragStart = (e: React.DragEvent<HTMLDivElement>) =>{
  e.dataTransfer.dropEffect = "move";
  e.dataTransfer.setData('text', e.currentTarget.id)
}

const handledrop =(e: React.DragEvent<HTMLDivElement>) =>{
  const id = e.dataTransfer.getData('draggable')
  console.log("Somebody dropped"+id)
}
const enableDropping = (e:React.DragEvent<HTMLDivElement>) => {
  e.preventDefault();
}
const handleDragover = (e:React.DragEvent<HTMLDivElement>) =>{
  e.preventDefault();
  e.dataTransfer.dropEffect = "move"
}

//const target = document.getElementById("drop-target");
/*
  const draw28RandomNumbersfrom1to53NoDuplicates = (star:number[]) =>{
    
    const min = 1;
    const max = 53;
    //const countDup = new Map<number,number>();
    star[29];
    for(let i=1; i<53;i++)
    {
      const returnRandomCard = Math.floor(Math.random() * (max -min) +min);
      //const excludeDoubles = !star.includes(returnRandomCard)
      if(!star.includes(returnRandomCard))
      {
      star.push(returnRandomCard);
      //const Deck28StarA = dataFile.map(item => item.id = star[i])
      //const Deck28StarB = dataFile.map(item => item.id = returnRandomCard)
      const Deck28StarC = star.map(item => item = returnRandomCard)
      //console.log(Deck28StarA)// returns undefined 
      //console.log(Deck28StarB)// return the same number per array of 52. then return 52 arrays
      console.log(Deck28StarC)
      i++;
      
      }
    }
    return [star] + ",";
  }*/
/*
  const calculatorRemainingCardsInDeckAfter28Draw =()=>{

    //const CardsDrawLeftTally = new Map<number,number>();
    const CardDrawnFrom28Cards = draw28RandomNumbersfrom1to53([])
    //Sort array in in nuermical order before checking for duplicates
    const sort28CardsNumbers = CardDrawnFrom28Cards.sort((a,b) => a - b);
    
    for(let i = 0; i<sort28CardsNumbers.length; i++)
    {
      let left = 0;
      let right = sort28CardsNumbers.length + 1;
      const indextoremove = i;
      const newSort = [...sort28CardsNumbers.slice(1,indextoremove), ...sort28CardsNumbers.slice(indextoremove + 1)];
      const removedItem = sort28CardsNumbers[indextoremove]
      if(left !== right)
      {
        right++; 
      }
      return newSort +"," +indextoremove + removedItem +[i];
      
    }
    return -1;
  }*/
  //const draw28 = draw28RandomNumbersfrom1to53NoDuplicates([]);
  //const resultId28 = dataFile.find(d => d.imgLink === draw28)

  //Sort into Numbers Method so the App knows order to collect card from Ace to King
  //Deal cards on Columns and Rows. Deal 7 columns and random per row atleast 1 up to 7. 28 card in the columns and rows. 24 cards in the deck left over for play 
  //Move card objects to columns and rows after shuffle deck
  //Deal 1 card in first and then increment by 1 in reach column until dealt up to 7 card in column 7 
  //----Game Play methods-----
  //Code a function allow drag of drop of the card to put in shapes and a click function to put cards in shapes
  //Code a method to store all objects for each shape in to order from Ace to King. And make sure method does not allow object to enter shape stack unless in the correct sort order 
  //Click function to click the card to the next card in the Deck leftover to turn card
  //Define that sort Number can be called in a column with mix red and black in descending order
  //Define a method to allow drag and drop for the first seven cards in the column. Only top cards should be accessed.

const onDoubleClickHandler = () => {
        console.log("You have Clicked Twice");
    };
    /*
const handleClicktoPositionShape = () => {
  if(onDoubleClickHandler===true){
  }
}
*/
  return (
    <>
    
      <section id="center" className='background'
>
            
        <div className="hero">
          <img src={SoltaireLogo} className="cardInitial" alt="React logo" />
          <table>
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <img src={AceSpades} className="cardInitial" />
                </div>
              <div className="flip-card-back">
                <img src={BackOfCard} className="flip-card-back"/>
              </div>
            </div>
            
          </div>
          <th>
            <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <Suspense fallback={<p>⌛Downloading image...</p>}>
                <img onDoubleClick={onDoubleClickHandler} src={imageLinkAceSpades()} className="cardInitial"/>
              </Suspense>
              </div>
              <div className="flip-card-back">
              <img src={BackOfCard} className="flip-card-back"  />
              </div>
            </div>
          </div>
        </th>
          </table>
        </div>
        <div>
          <h1 >Solitaire Card Game In Production</h1>
          

        <table>
        <div className="dropzone">
          <div ref={sourceRef} onDragStart={handleDragStart} id="draggable" draggable="true">Drag Me</div>


      <th>

        <div
          draggable="true"
          onDragOver={handleDragover}
          onDrop={drop}
          onDragEnter={handleDragOverStart}
          onDragLeave={handleDragOverEnd}
          
          style={ dragOver ? {fontWeight: 'bold', background: 'black'} : {}}
          className="dropzone" id="drop-target">Spades</div>
          </th>
      <th> <div draggable="true"
      
          onDragOver={enableDropping} 
          onDrop={drop}
          onDragEnter={handleDragOverStart}
          onDragLeave={handleDragOverEnd}
          style={ dragOver ? {fontWeight: 'bold', background: 'black'} : {}}
          className="dropzone" id="drop-target2">Clubs{dragOver}</div>
        </th>
        <th>
        <div draggable="true"
          onDragOver={enableDropping} 
          onDrop={drop}
          onDragEnter={handleDragOverStart}
          onDragLeave={handleDragOverEnd}
          style={ dragOver ? {fontWeight: 'bold', background: 'red'} : {}}
          className="dropzone" id="drop-target3">Diamonds{dragOver}</div>
        </th>
        <th>
          <div draggable="true"
          onDragOver={enableDropping} 
          onDrop={handledrop}
          onDragEnter={handleDragOverStart}
          onDragLeave={handleDragOverEnd}
          style={ dragOver ? {fontWeight: 'bold', background: 'red'} : {}}
          className="dropzone" id="drop-target4"><p>Hearts</p>{dragOver}</div>
          </th>
          <th>
                      <img width="120px" draggable={true} src={resultId?.imgLink} />
                      </th>
            <>       </>
            <th>
            <img width="120px" draggable={true} src={resultId2?.imgLink} />
            </th>
      
        </div>
        </table>
        </div>
        
        <br></br>
        <br></br>
        <br></br>
        <br></br>
            <ul> 



          </ul>
        <table>


        </table>
        {secondDis}
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Select New Card from Deck {nextCard}
        </button>
                <button
          type="button"
          className="counter"
          onClick={handleStartGame}
        >
          Start Game
        </button>
        <button
          type="button"
          className="counter"
          onClick={handleStopGame}
        >
          Stop Game
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Solitaire Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://" target="_blank">
                <img className="logo" src={SoltaireLogo} alt="" />
                Explore Solitaire System
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={SoltaireLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Solitaire Inaxtor Community</p>
          <ul>
            <li>
              <a href="https://github.com" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>

            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>

            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer" className='background'></section>
    </>
  )
}
export default App
