import { useCombobox } from "downshift";
import { Search } from "lucide-react";
import { useMemo } from "react";

function ProblemAutocomplete({ problems, query, setQuery }) {
  const items = useMemo(() => {
    if (!query) return [];
    return problems.filter((p) =>
      p.title.toLowerCase().includes(query.trim().toLowerCase())
    );
  }, [query, problems]);

  const {
    isOpen,
    getMenuProps,
    getInputProps,
    highlightedIndex,
    getItemProps,
  } = useCombobox({
    items,
    itemToString: (item) => (item ? item.title : ""),
    inputValue: query,
    onInputValueChange: ({ inputValue }) => {
      setQuery(inputValue || "");
    },
    onSelectedItemChange: ({ selectedItem }) => {
      if (selectedItem) setQuery(selectedItem.title);
    },
  });

  return (
 <div className="relative w-full max-w-xl mx-auto">
  {/* Input wrapper */}
  <div className="flex items-center bg-slate-800 border border-slate-700 rounded-xl px-3 py-1 focus-within:ring-2 focus-within:ring-indigo-500 transition">
    <Search className="h-4 w-4 text-slate-400 mr-2" />

    <input
      {...getInputProps()}
      placeholder="Search problems..."
      className="flex-1 bg-transparent text-white px-2 py-2 focus:outline-none placeholder-slate-400"
    />

    <button
      type="button"
      className="ml-2 px-4 py-1.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition"
    >
      Search
    </button>
  </div>

  {/* Dropdown */}
  <ul
    {...getMenuProps()}
    className="absolute w-full bg-slate-900 border border-slate-700 rounded-lg mt-1 shadow-lg z-10"
  >
    {isOpen &&
      items.slice(0, 6).map((item, index) => (
        <li
          key={item._id}
          {...getItemProps({ item, index })}
          className={`px-4 py-2 cursor-pointer ${
            highlightedIndex === index
              ? "bg-indigo-600 text-white"
              : "text-white hover:bg-slate-800"
          }`}
        >
          {item.title}
        </li>
      ))}
  </ul>
</div>

  );
}
export default  ProblemAutocomplete;