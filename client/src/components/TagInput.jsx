import { useState, useContext } from 'react';
import { DarkModeContext } from '../context/DarkModeContext';

const PREDEFINED_TAGS = [
  'Work',
  'Personal',
  'Shopping',
  'Health',
  'Learning',
  'Finance',
  'Home',
  'Travel'
];

export default function TagInput({ tags, onTagsChange }) {
  const { isDarkMode } = useContext(DarkModeContext);
  const [input, setInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleAddTag = (tag) => {
    const trimmedTag = tag.trim();
    if (trimmedTag && !tags.includes(trimmedTag)) {
      onTagsChange([...tags, trimmedTag]);
      setInput('');
      setShowSuggestions(false);
    }
  };

  const handleRemoveTag = (index) => {
    onTagsChange(tags.filter((_, i) => i !== index));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag(input);
    }
  };

  const filteredSuggestions = PREDEFINED_TAGS.filter(
    tag => tag.toLowerCase().includes(input.toLowerCase()) && !tags.includes(tag)
  );

  return (
    <div>
      <label className="block text-sm font-semibold mb-2">Tags (Optional)</label>
      
      {/* Tag Display */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded-full text-sm"
            >
              #{tag}
              <button
                type="button"
                onClick={() => handleRemoveTag(index)}
                className="text-white hover:text-red-200 font-bold"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Tag Input */}
      <div className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setShowSuggestions(true);
          }}
          onKeyPress={handleKeyPress}
          onFocus={() => setShowSuggestions(true)}
          placeholder="Type tag name and press Enter..."
          className="input-style"
        />

        {/* Suggestions Dropdown */}
        {showSuggestions && (input || filteredSuggestions.length > 0) && (
          <div className={`absolute left-0 right-0 mt-1 rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto ${
            isDarkMode ? 'bg-gray-700 border border-gray-600' : 'bg-white border border-gray-200'
          }`}>
            {filteredSuggestions.length > 0 ? (
              filteredSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleAddTag(suggestion)}
                  className={`w-full text-left px-4 py-2 hover:bg-blue-600 hover:text-white transition ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  #{suggestion}
                </button>
              ))
            ) : input.trim() ? (
              <button
                type="button"
                onClick={() => handleAddTag(input)}
                className={`w-full text-left px-4 py-2 hover:bg-blue-600 hover:text-white transition ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}
              >
                Create "{input.trim()}"
              </button>
            ) : null}
          </div>
        )}
      </div>

      {/* Popular Tags */}
      <div className="mt-3">
        <p className={`text-xs font-semibold mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Popular Tags:
        </p>
        <div className="flex flex-wrap gap-2">
          {PREDEFINED_TAGS.filter(tag => !tags.includes(tag)).slice(0, 4).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => handleAddTag(tag)}
              className={`px-2 py-1 rounded-full text-xs font-semibold transition hover:bg-blue-600 hover:text-white ${
                isDarkMode
                  ? 'bg-gray-700 text-white'
                  : 'bg-gray-200 text-gray-900'
              }`}
            >
              +{tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
