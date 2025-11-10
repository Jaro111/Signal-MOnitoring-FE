const url = "http://localhost:5000";

export const getAllData = async (symbol) => {
  const res = await fetch(`${url}/getSymbolData/${symbol}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();
  return data.symbolData;
};

// const getAllData = async () => {
//   const res = await fetch(`${url}/getAll`, {
//     method: "GET",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       id: id,
//       color: color,
//     }),
//   });
// };
