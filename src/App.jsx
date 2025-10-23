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
    <div
      style={objPhotos}
      className="min-h-screen bg-cover bg-center flex justify-center items-center px-4"
    >
      <h1 className="absolute top-20 text-3xl uppercase font-bold text-center drop-shadow-lg stroke text-white">Galleta De La Fortuna</h1>

      <article className="max-w-[400px] bg-white p-6 rounded-2xl shadow-2xl">
        <Phrase phraseSelected={phraseSelected} />
        <BtnPhrase
          setPhraseSelected={setPhraseSelected}
          setBgSelected={setBgSelected}
        />
      </article>

      <footer className="absolute bottom-20 bg-indigo-950/75 p-5 rounded-lg text-white
        ">{phraseSelected.author}</footer>
    </div>
  );
}

export default App;
