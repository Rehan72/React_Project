import { Search as SearchIcon } from "lucide-react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { Input } from "../../ui/input";

function Search({ onSearch }) {
  const [inputValue, setInputValue] = useState("");
  const [debouncedValue, setDebouncedValue] = useState(inputValue);

  // Debounce logic to limit the search function calls
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(inputValue);
    }, 300); // Delay of 300ms

    return () => {
      clearTimeout(handler);
    };
  }, [inputValue]);

  // Trigger the onSearch callback whenever debounced value changes
  useEffect(() => {
    if (onSearch) {
      onSearch(debouncedValue);
    }
  }, [debouncedValue, onSearch]);

  return (
    <div className="absolute max-w-md">
      {/* Input Field */}
      <Input
        placeholder="Search..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && onSearch) {
            onSearch(inputValue);
          }
        }}
        className="w-full rounded-full h-12 border border-gray-300 px-4 py-2 pr-12 text-lg text-black shadow focus:border-[#2390a8] focus:outline-none focus:ring-2 focus:ring-blue-300 placeholder:text-gray-900"
        style={{
          fontSize: "16px", // Adjust input text size
          color: "black", // Input text color
        }}
      />
      {/* Search Button */}
      <button
        onClick={() => onSearch(inputValue)}
        className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-[#0E4653] text-white p-3 rounded-full shadow hover:bg-[#083a45] focus:outline-none focus:ring-2 focus:ring-blue-300"
      >
        <SearchIcon className="h-5 w-5" />
      </button>
    </div>
  );
}

// PropTypes for Search component
Search.propTypes = {
  onSearch: PropTypes.func.isRequired, // Required callback function to handle search
};

export default Search;
