import { useState, useEffect } from "react";

export default function Jocker() {
  const [jock, setJock] = useState({});

  const url = "https://official-joke-api.appspot.com/random_joke";

  const getJock = async () => {
    try {
      const response = await fetch(url);
      const data = await response.json();

      setJock(data);
      console.log("Joke:", data);
    } catch (error) {
      console.error("Error fetching joke:", error);
    }
  };

  useEffect(() => {
    getJock();
  }, []);

  return (
    <div>
      <h2>Jokes</h2>

      <p>{jock.setup}</p>
      <p>{jock.punchline}</p>

      <button onClick={getJock}>
        Get Joke
      </button>
    </div>
  );
}