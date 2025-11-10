import React from "react";
import { useState, useEffect } from "react";
import { CoinCard } from "./CoinCard";
import { CoinCardTitle } from "./CoinCardTitle";
import { getAllData } from "../utils/getData";
import "./MainPage.css";

export const MainPage = () => {
  const [coinData, setCoinData] = useState([]);
  const [headers, setHeaders] = useState({});
  //
  const fetchData = async () => {
    const data = await getAllData("BTC%2FUSDT");
    console.log(data);
    setCoinData(data);
    //
  };

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="mainPage-wrapper">
      <CoinCardTitle />
      {coinData.map((item, index) => {
        return <CoinCard key={index} item={item} />;
      })}
    </div>
  );
};
