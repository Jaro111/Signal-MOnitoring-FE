const url = "http://localhost:5000";

export const deleteSymbolData = async () => {
  const res = await fetch(`${url}/deleteSymbolData`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: id,
    }),
  });

  const data = res.json();
  return data;
};
