const url = "http://localhost:5000";

export const calcHighLow = async () => {
  const res = await fetch(`${url}/calcHighLow`, {
    method: "POST",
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
