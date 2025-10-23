const Phrase = ({ phraseSelected }) => {
  return (
    <div>
      <p className="text-center font-semibold mb-6">{phraseSelected.phrase}</p>
    </div>
  );
};

export default Phrase;
