import React, { useState } from "react";

const initState = ["Tohid", "Adanan"];

const ArrayUseState = () => {
  const [persons, setPersons] = useState(initState);

  const handleClick = () => {
    // persons.push("Tohid");
    // persons.push("Adanan");
    // setPersons(persons)

    const newPersons = [...persons];
    newPersons.push("Tohid");
    newPersons.push("Adanan");
    setPersons(newPersons);
  };

  console.log("ArrayUseState Render");

  return (
    <div>
      <button onClick={handleClick}>Click</button>
      {persons.map((person, index) => (
        <div key={index}>{person}</div>
      ))}
    </div>
  );
};

export default ArrayUseState;
