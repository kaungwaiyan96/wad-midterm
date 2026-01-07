import "./item-manager-app.css";
import { useState, useRef } from "react";

import deleteLogo from '../assets/delete.svg';
import stationaryLogo from '../assets/ink_pen.svg';
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager() {
  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  
  // States for the form inputs
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState(0);

  // Ref for the item name input as required [cite: 87]
  const itemName = useRef(null);

  // Map category names to their respective icons [cite: 108, 109, 110, 111]
  const getCategoryIcon = (cat) => {
    switch (cat) {
      case "Stationary": return stationaryLogo;
      case "Kitchenware": return kitchenwareLogo;
      case "Appliance": return applianceLogo;
      default: return null;
    }
  };

  const handleAddItem = () => {
    const name = itemName.current.value.trim();
    const numPrice = parseFloat(price);

    // Validation logic [cite: 95, 96, 97, 98, 99]
    if (!name) {
      setErrorMsg("Item name must not be empty"); // [cite: 101]
      return;
    }
    if (items.some(item => item.name.toLowerCase() === name.toLowerCase())) {
      setErrorMsg("Item must not be duplicated"); // [cite: 102]
      return;
    }
    if (!category) {
      setErrorMsg("Please select a category"); // [cite: 103]
      return;
    }
    if (numPrice < 0 || isNaN(numPrice)) {
      setErrorMsg("Price must not be less than 0"); // [cite: 104]
      return;
    }

    // Success: Add item [cite: 89, 105]
    const newItem = {
      id: items.length > 0 ? items[items.length - 1].id + 1 : 1,
      name,
      category,
      price: numPrice.toFixed(2)
    };

    setItems([...items, newItem]);
    setErrorMsg(""); // Clear error
    
    // Reset form
    itemName.current.value = "";
    setCategory("");
    setPrice(0);
  };

  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id)); // [cite: 107]
  };

  return (
    <>
      <div id="h1">Item Management</div>
      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>
          <tbody>
            {/* List existing items */}
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>
                  <img src={getCategoryIcon(item.category)} alt={item.category} width="20" />
                </td>
                <td>{item.price}</td>
                <td>
                  <img 
                    src={deleteLogo} 
                    alt="delete" 
                    style={{ cursor: 'pointer' }} 
                    onClick={() => handleDelete(item.id)}
                  />
                </td>
              </tr>
            ))}

            {/* Form row - must be the last row [cite: 85] */}
            <tr>
              <td></td>
              <td>
                <input type="text" ref={itemName} placeholder="Item Name" />
              </td>
              <td>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="" disabled>Select Category</option>
                  <option value="Stationary">Stationary</option>
                  <option value="Kitchenware">Kitchenware</option>
                  <option value="Appliance">Appliance</option>
                </select>
              </td>
              <td>
                <input 
                  type="number" 
                  value={price} 
                  onChange={(e) => setPrice(e.target.value)} 
                />
              </td>
              <td>
                <button onClick={handleAddItem}>Add Item</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div id="error-message" style={{ color: 'red', marginTop: '10px' }}>
        {errorMsg} {/* [cite: 100] */}
      </div>
    </>
  );
}

export default ItemManager;