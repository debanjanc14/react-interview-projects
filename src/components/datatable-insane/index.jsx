import React, { useEffect, useState } from "react";
import "./style.css";

const DataTable = () => {
  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    age: "",
  });

  const [data, setData] = useState([]);
  const [updateItem, setUpdateItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  // console.log(formData);
  const LastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = LastItem - itemsPerPage;

  let filteredItems = data.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const fliteredData = filteredItems.slice(indexOfFirstItem, LastItem);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // Load data from localStorage when the component mounts
  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("data")) || [];
    setData(storedData);
  }, []);

  // Update localStorage whenever data state changes
  useEffect(() => {
    if (data.length > 0) {
      localStorage.setItem("data", JSON.stringify(data));
    }
  }, [data]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddClick = () => {
    if (formData.name && formData.gender && formData.age) {
      if (updateItem) {
        const updatedData = data.map((item) =>
          item.id === updateItem.id ? { ...item, ...formData } : item
        );
        setData(updatedData);
        setUpdateItem(null);
      } else {
        const newData = {
          id: Date.now(),
          name: formData.name,
          gender: formData.gender,
          age: formData.age,
        };
        setData([...data, newData]);
      }
      setFormData({ name: "", age: "", gender: "" });
    }
  };

  const handleDelete = (id) => {
    const updateList = data.filter((item) => item.id !== id);
    setData(updateList);
  };

  const handleEditClick = (item) => {
    setUpdateItem(item);
    // console.log(item);
    setFormData({ name: item.name, age: item.age, gender: item.gender });
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="container">
      <div className="add-container">
        <div className="info-container">
          <input
            onChange={handleInputChange}
            type="text"
            placeholder="Name"
            name="name"
            value={formData.name}
          />
          <input
            onChange={handleInputChange}
            type="text"
            placeholder="Gender"
            name="gender"
            value={formData.gender}
          />
          <input
            onChange={handleInputChange}
            type="text"
            placeholder="Age"
            name="age"
            value={formData.age}
          />
        </div>
        <button onClick={handleAddClick} className="add">
          {updateItem ? "Update" : "Add"}
        </button>
      </div>

      <div className="search-table-container">
        <input
          className="search-input"
          onChange={handleSearch}
          type="text"
          placeholder="Search by name"
          value={searchTerm}
        />
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Gender</th>
              <th>Age</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {fliteredData.map((item) => (
              <tr key={item.id}>
                <td id={item.id}>{item.name}</td>
                <td id={item.id}>{item.gender}</td>
                <td id={item.id}>{item.age}</td>
                <td className="actions">
                  <button
                    onClick={() => handleEditClick(item)}
                    className="edit"
                  >
                    EDIT
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="delete"
                  >
                    DELETE
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pagination">
          {Array.from(
            { length: Math.ceil(filteredItems.length / itemsPerPage) },
            (_, index) => (
              <button
                key={index + 1}
                onClick={() => paginate(index + 1)}
                style={{
                  backgroundColor: currentPage === index + 1 && "lightgreen",
                }}
              >
                {index + 1}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default DataTable;
