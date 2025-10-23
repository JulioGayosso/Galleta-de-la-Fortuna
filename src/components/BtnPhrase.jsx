import getRandomNumbers from "../utils/getRandomNumbers";
import quotes from "../data/phrases.json";
import photos from "../data/photos.json";

const BtnPhrase = ({ setPhraseSelected, setBgSelected }) => {
  const changePhrase = () => {
    // devuleve la frase cuando se le da click al boton
    setPhraseSelected(quotes[getRandomNumbers(quotes.length)]);
    // devulve el fondo aleatorio cuando se da click al boton
    setBgSelected(photos[getRandomNumbers(photos.length)]);
  };

  return (
    <button
      onClick={changePhrase}
      className="hover:scale-125 transition-transform cursor-pointer ml-auto block bg-indigo-700 py-2 px-4 rounded-xl"
    >
      Da click aqui
    </button>
  );
};

export default BtnPhrase;
