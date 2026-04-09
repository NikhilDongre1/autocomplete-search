const SuggestionBar = ({ data }) => {
  return (
    <div className="suggestionBox">
      {data?.map((item) => {
        return (
          <div className="suggestions" key={item?.id}>
            {item?.name}
          </div>
        );
      })}
    </div>
  );
};

export default SuggestionBar;
