import { React, useState } from "react";
import { createRoot } from "react-dom/client";

async function deal() {
  const resp = await fetch("/api/v1/deal");
  const card = await resp.json();
  return card;
}

function Card({ rank, suit, selected, onClick }) {
  return (
    <img
      className="card"
      onClick={onClick}
      src={
        selected
          ? "https://deckofcardsapi.com/static/img/back.png"
          : `https://deckofcardsapi.com/static/img/${rank}${suit}.png`
      }
    ></img>
  );
}

function App({ initialHand }) {
  const [hand] = useState(initialHand);

  const [selected, setSelected] = useState([]);

  function toggleSelected(index) {
    if (!selected.includes(index)) {
      setSelected(selected.concat([index]));
    } else {
      setSelected(selected.filter((elt) => elt !== index));
    }
  }

  return (
    <div>
      {hand.map((c, index) => (
        <Card
          key={index}
          rank={c.rank}
          suit={c.suit}
          selected={selected.includes(index)}
          onClick={() => toggleSelected(index)}
        />
      ))}
    </div>
  );
}

async function main() {
  console.log("hello world!");
  console.log("finally!!");
  // let the server deal the hand
  const initialHand = await Promise.all([
    deal(),
    deal(),
    deal(),
    deal(),
    deal(),
  ]);
  console.log(initialHand);

  // create React elements
  const root = createRoot(document.getElementById("app"));
  root.render(<App initialHand={initialHand} />);
}

window.onload = main;
