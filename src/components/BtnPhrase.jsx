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
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
    >
      Da click aqui
    </button>
  );
};

export default BtnPhrase;
