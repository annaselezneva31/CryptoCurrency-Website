import React, { useEffect, useState } from "react";
import { Menu, Spin } from "antd";
import axios from "axios";
import CryptoCurrencyCard from "./Components/CryptoCurrencyCard";

const App = () => {
  const [currencies, setCurrencies] = useState([]);
  const [currencyId, setCurrencyId] = useState(1);
  const [currencyData, setCurrencyData] = useState(null);

  const fetchCurrencies = () => {
    axios.get("http://127.0.0.1:8000/currencies").then((res) => {
      const currenciesResponse = res.data;
      const menuItems = [
        {
          key: "grp",
          label: "List of Cryptocurrencies ",
          type: "group",
          children: currenciesResponse.map((cur) => {
            return { label: cur.name, key: cur.id };
          }),
        },
      ];
      setCurrencies(menuItems);
    });
  };

  const fetchCurrencyData = () => {
    axios.get(`http://127.0.0.1:8000/currencies/${currencyId}`).then((res) => {
      setCurrencyData(res.data);
    });
  };

  useEffect(() => {
    fetchCurrencies();
  }, []);

  useEffect(() => {
    setCurrencyData(null);
    fetchCurrencyData();
  }, [currencyId]);

  const onClick = (e) => {
    console.log("click ", e);
    setCurrencyId(e.key);
  };

  return (
    <div className="flex">
      <Menu
        onClick={onClick}
        style={{ width: 256 }}
        defaultSelectedKeys={["1"]}
        defaultOpenKeys={["sub1"]}
        mode="inline"
        items={currencies}
        className="h-screen overflow-scroll"
      />
      <div className="mx-auto my-auto">
        {currencyData ? (
          <CryptoCurrencyCard currency={currencyData} />
        ) : (
          <Spin size="large" />
        )}
      </div>
    </div>
  );
};
export default App;
