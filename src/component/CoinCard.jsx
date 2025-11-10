import React from "react";
import "./CoinCard.css";

export const CoinCard = (props) => {
  const { item } = props;

  const dateFunction = (dateZulu) => {
    const date = new Date(dateZulu);

    const day = String(date.getUTCDate()).padStart(2, "0");
    const month = String(date.getUTCMonth() + 1).padStart(2, "0"); // +1 bo miesiące od 0
    const year = String(date.getUTCFullYear()).slice(-2);
    const hours = String(date.getUTCHours()).padStart(2, "0");
    const minutes = String(date.getUTCMinutes()).padStart(2, "0");

    return `${day}-${month}-${year} ${hours}:${minutes}`;
  };
  const roundTo2 = (param) => {
    const myNumber = Number(param);
    return Number(myNumber.toFixed(2));
  };
  return (
    <div className="CoinCard-wrapper">
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-text">{item.symbol}</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-text">{item.timeframe}</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-text">{dateFunction(item.date)}</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-text">{item.signal}</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-text">{roundTo2(item.close)}</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-text">
          {roundTo2(item.buyVolume - item.sellVolume)}
        </p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-text">{roundTo2(item.obDelta)}</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-text">{item.obDirection}</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-text">{roundTo2(item.obImbalance)}</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-text">{roundTo2(item.high)}</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-text">{roundTo2(item.low)}</p>
      </div>
    </div>
  );
};
