import React, { useState } from "react";


const SearchFilter = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const items = [
    { id: 1, name: "Apple", category: "Fruit" },
    { id: 2, name: "Banana", category: "Fruit" },
    { id: 3, name: "Carrot", category: "Vegetable" },
    { id: 4, name: "Broccoli", category: "Vegetable" },
    { id: 5, name: "Orange", category: "Fruit" },
    { id: 6, name: "Spinach", category: "Vegetable" },
    { id: 7, name: "Mango", category: "Fruit" },
    { id: 8, name: "Tomato", category: "Vegetable" },
    { id: 9, name: "Grapes", category: "Fruit" },
    { id: 10, name: "Cucumber", category: "Vegetable" },
  ];

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredItems = items.filter((i) => {
    let searchLower = searchTerm.toLowerCase();
    return (
      i.name.toLowerCase().includes(searchLower) ||
      i.category.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div>
      <h3>Search Filter</h3>
      <br />
      <label htmlFor="">Search:</label>
      <input
        type="text"
        name="search"
        id="search"
        value={searchTerm}
        onChange={handleChange}
      />
      <br />
      <br />
     
      <br />
      <table border={"2"}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          {filteredItems.length > 0 ? (
            filteredItems.map((i) => {
              return (
                <tr key={i.id}>
                  <td>{i.id}</td>
                  <td>{i.name}</td>
                  <td>{i.category}</td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="3">No items found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SearchFilter;
