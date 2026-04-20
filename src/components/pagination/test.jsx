// After Search Filter implementation------------------------->
import React, { useState } from "react";
import Pagination from ".";
import "./pagination.css";

const PaginationTest = () => {
  const dummyData = Array.from({ length: 100 }, (_, index) => ({
    id: index + 1,
    name: `product ${index + 1}`,
  }));

  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const [query, setQuery] = useState("");

  // Filter the data based on the search query
  const filteredData = dummyData.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  // Calculate the index of the first and last items for the current page
  const indexOfLastItem = itemsPerPage * currentPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  // Get the list of items for the current page from the filtered data
  const currentListOfItems = filteredData.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  console.log(currentListOfItems, indexOfLastItem, indexOfFirstItem);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle search input change
  const handleSearch = (e) => {
    const searchQuery = e.target.value;
    setQuery(searchQuery);
    setCurrentPage(1); // Reset to the first page whenever a new search is made
  };

  return (
    <div>
      <h1>Pagination with Search</h1>
      <div>
        <input
          onChange={handleSearch}
          type="text"
          value={query}
          placeholder="Search here"
        />
      </div>
      <ul className="list-items">
        {currentListOfItems.map((listItem) => (
          <li key={listItem.id}>{listItem.name}</li>
        ))}
      </ul>
      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(filteredData.length / itemsPerPage)}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default PaginationTest;
