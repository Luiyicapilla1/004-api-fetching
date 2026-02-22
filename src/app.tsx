import { useEffect, useState } from "react";

const CATS_FACT_URL = "https://catfact.ninja/fact";
const CATS_IMG_URL = "https://cataas.com/cat/says/paco";

export default function App() {
  const [fact, setFact] = useState();
  const [catImage, setCatImage] = useState();

  useEffect(() => {
    fetch(CATS_FACT_URL)
      .then((response) => response.json())
      .then((data) => setFact(data.fact));
  }, []);

  useEffect(() => {
    fetch(CATS_IMG_URL)
      .then((response) => response.json())
      .then((data) => setCatImage(data.url));
  }, [fact]);

  return (
    <section>
      <p>{fact && fact}</p>
      <img src={catImage && catImage}></img>
    </section>
  );
}
