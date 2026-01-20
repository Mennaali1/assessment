import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [checkedItems, setCheckedItems] = useState([]);
  const items = ["Page 1", "Page 2", "Page 3", "Page 4", "Page 5", "Page 6"];

  const handleCheck = (item) => {
    if (checkedItems.includes(item)) {
      setCheckedItems(checkedItems.filter((i) => i !== item));
    } else {
      setCheckedItems([...checkedItems, item]);
    }
  };

  const handleSelectAll = () => {
    if (checkedItems.length === items.length) {
      setCheckedItems([]);
    } else {
      setCheckedItems([...items]);
    }
  };

  const isAllChecked = checkedItems.length === items.length;

  return (
    <div className="container">
      <div className="card">
        <div className="scroll-box">
          <div className="all-pages">
            <label className="checkbox-label">
              <span>All Pages</span>
              <input
                type="checkbox"
                checked={isAllChecked}
                onChange={handleSelectAll}
              />
            </label>
          </div>

          <hr className="separator" />
          {items.map((item) => (
            <label key={item} className="checkbox-label">
              <input
                type="checkbox"
                checked={checkedItems.includes(item)}
                onChange={() => handleCheck(item)}
              />
              {item}
            </label>
          ))}
        </div>
        <hr className="separator" />
        <div className="button-wrapper">
          <button
            className={`custom-button ${checkedItems.length > 0 ? "active" : ""}`}
            onClick={() => alert("Button clicked!")}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
