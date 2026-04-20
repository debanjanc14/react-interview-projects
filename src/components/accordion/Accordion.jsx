import React, { useState } from "react";
import "./style.css";
import AccordionItem from "./AccordionItem";
import data from "./data";
import AccordionSingleItem from "./AccordionSingleItem";

const Accordion = () => {
  const [currentOpen, setCurrentOpen] = useState(null);

  console.log(data);
  return (
    <div className="accordion-container">
      <h3 className="faq">Frequently asked questions(FAQ,s)</h3>
      {data.map((item, index) => (
        <AccordionItem item={item} number={index} />
      ))}

      <h3 className="faq">---------------SINGLE ITEM--------------------</h3>

      {data.map((item, index) => (
        <AccordionSingleItem
          item={item}
          number={index}
          currentOpen={currentOpen}
          setCurrentOpen={setCurrentOpen}
        />
      ))}
    </div>
  );
};

export default Accordion;
