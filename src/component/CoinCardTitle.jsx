import React from "react";
import "./CoinCartTitle.css";

export const CoinCardTitle = () => {
  return (
    <div className="CoinCard-wrapper">
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-title-text">SYMBOL</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-title-text">TimeFrame</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-title-text">DATE</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-title-text">SIGNAL</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-title-text">CLOSE PRICE</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-title-text">VOLUME</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-title-text">OB(&Delta;)</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-title-text">OB DIRECTION</p>
      </div>

      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-title-text">OB IMB</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-title-text">HIGH</p>
      </div>
      <div className="CoinCard-item-wrapper">
        <p className="CoinCard-title-text">LOW</p>
      </div>
    </div>
  );
};
