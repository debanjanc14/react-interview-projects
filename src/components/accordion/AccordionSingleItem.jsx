import React, { useState } from "react";

const AccordionSingleItem = ({ item, number, currentOpen, setCurrentOpen }) => {
  // console.log(item);

  const isOpen = number === currentOpen;
  const handleToggle = () => {
    setCurrentOpen(isOpen ? null : number);
  };

  return (
    <div
      className={`accordion ${isOpen ? "active" : ""}`}
      onClick={handleToggle}
    >
      <div className="accordion-header">
        <span className="accordion-icon">{isOpen ? "-" : "+"}</span>
        <span className="accordion-number">
          {number < 9 ? `0${number + 1}` : number + 1}
        </span>
        <span className="accordion-title">{item.question}</span>
      </div>
      {isOpen && (
        <div className="accordion-content">
          <p>{item.answer}</p>
        </div>
      )}
    </div>
  );
};

export default AccordionSingleItem;
