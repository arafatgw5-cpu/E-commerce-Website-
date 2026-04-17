"use client";

import React, { useEffect, useState } from "react";
import { Search, X } from "lucide-react";

interface SearchInputProps {
  className?: string;
  onSearch?: (value: string) => void;
  onChangeValue?: (value: string) => void;
  placeholder?: string;
  defaultValue?: string;
  disabled?: boolean;
  showClearButton?: boolean;
  searchOnType?: boolean;
}

const SearchInput = ({
  className = "",
  onSearch,
  onChangeValue,
  placeholder = "Search products here...",
  defaultValue = "",
  disabled = false,
  showClearButton = true,
  searchOnType = false,
}: SearchInputProps) => {
  const [query, setQuery] = useState(defaultValue);

  useEffect(() => {
    setQuery(defaultValue);
  }, [defaultValue]);

  const handleSearch = () => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;
    onSearch?.(trimmedQuery);
  };

  const handleClear = () => {
    setQuery("");
    onChangeValue?.("");
    onSearch?.("");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onChangeValue?.(value);

    if (searchOnType) {
      onSearch?.(value.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div
      className={`flex w-full max-w-[655px] items-center overflow-hidden rounded-md border-2 border-[#2f66b3] bg-white ${disabled ? "opacity-60" : ""} ${className}`}
    >
      <input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        className="h-[40px] w-full px-4 text-[14px] text-gray-700 outline-none placeholder:text-gray-400 disabled:cursor-not-allowed"
      />

      {showClearButton && query && !disabled && (
        <button
          type="button"
          onClick={handleClear}
          className="flex h-[40px] w-[40px] items-center justify-center text-gray-500 transition hover:bg-gray-100 hover:text-red-500 cursor-pointer"
        >
          <X size={18} />
        </button>
      )}

      <button
        type="button"
        onClick={handleSearch}
        disabled={disabled}
        className="flex h-[40px] w-[45px] cursor-pointer items-center justify-center bg-[#2f66b3] text-white transition hover:bg-[#1e4f91] disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        <Search size={18} />
      </button>
    </div>
  );
};

export default SearchInput;
