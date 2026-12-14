 import { useState } from "react";
import "./Lottery.css";
import Ticket from "./Ticket";

export default function Lottery({ n = 3, winningSum = 15 }) {
  const generateTicket = (size) => {
    return Array.from(
      { length: size },
      () => Math.floor(Math.random() * 10)
    );
  };

  const [ticket, setTicket] = useState(generateTicket(n));

  const buyTicket = () => {
    setTicket(generateTicket(n));
  };

  const sum = ticket.reduce((acc, digit) => acc + digit, 0);
  const isWinner = sum === winningSum;

  return (
    <div className="lottery-container">
      <h1>🎰 Lottery Game</h1>
      <br />
      <hr />
      <br />
      <h3 className="rule">
        You will win if the sum of the digits equals {winningSum}!
      </h3>

      <Ticket ticket={ticket} />
      <br />
      <button className="btn" onClick={buyTicket}>
        Buy Lottery Ticket
      </button>

      {isWinner ? (
        <h2 className="win">
          🎉 Congratulations! You Won the Lottery!
        </h2>
      ) : (
        <h2 className="lose">
          ❌ Better Luck Next Time!
        </h2>
      )}
    </div>
  );
}