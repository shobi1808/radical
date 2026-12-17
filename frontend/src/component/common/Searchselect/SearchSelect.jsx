import Select from "react-select";
import "./SearchSelect.css";

const SearchSelect = ({
  options = [],
  value,
  onChange,
  placeholder = "Search or select...",
}) => {

  const selectedOption = options.find(
    (option) => String(option.value) === String(value)
  ) || null;


  const handleChange = (selected) => {

    onChange(selected ? String(selected.value) : "");

  };


  
  const filterOption = (option, inputValue) => {

    const searchValue = inputValue.trim().toLowerCase();

    const searchText = `
      ${option.data.label}
      ${option.data.email || ""}
      ${option.data.phone || ""}
      ${option.data.role || ""}
    `.toLowerCase();

    return searchText.includes(searchValue);

  };


  return (

    <Select
      className="search-select"
      classNamePrefix="search-select"
      options={options}
      value={selectedOption}
      onChange={handleChange}
      placeholder={placeholder}
      isSearchable={true}
      isClearable={true}
      filterOption={filterOption}
      noOptionsMessage={() => "No results found"}
      formatOptionLabel={(option, { context }) => (

        context === "menu" ? (

          <div className="search-option">

            <div className="search-option-name">
              {option.label}
            </div>

            <div className="search-option-details">
              {[
                option.email,
                option.phone,
                option.role,
              ].filter(Boolean).join(" • ")}
            </div>

          </div>

        ) : (

          option.label

        )

      )}
    />

  );

};

export default SearchSelect;