import quotes from "./data/phrases.json";
import "./App.css";
import getRandomNumbers from "./utils/getRandomNumbers";
import { useState } from "react";
import Phrase from "./components/Phrase";
import BtnPhrase from "./components/BtnPhrase";
import photos from "./data/photos.json";

function App() {
  // obtiene el index del arreglo de quotes
  const indexRandom = getRandomNumbers(quotes.length);
  // guardamos la frase seleccionado pór el index
  const [phraseSelected, setPhraseSelected] = useState(quotes[indexRandom]);

  const indexPhotos = getRandomNumbers(photos.length);
  const [bgSelected, setBgSelected] = useState(photos[indexPhotos]);

  //! forma 2 de  seleccionar los items y llamarlos con ls funcion get
  // const [bgSelected, setBgSelected] = useState(photos[getRandomNumbers(photos.length)])

  const objPhotos = {
    backgroundImage: `url(/images/fondo${bgSelected}.png)`,
  };

  return (
    <div style={objPhotos}>
      <h1 className="text-3xl font-bold text-red-700">Galleta De La Fortuna</h1>

      <Phrase phraseSelected={phraseSelected} />
      <BtnPhrase
        setPhraseSelected={setPhraseSelected}
        setBgSelected={setBgSelected}
      />
    </div>
  );
}

export default App;
