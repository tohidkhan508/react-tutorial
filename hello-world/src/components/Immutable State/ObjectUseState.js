import React, { useState } from "react";

const initstate = {
  fname: "Tohid",
  lname: "Khan",
};

const ObjectUseState = () => {
  const [person, setPerson] = useState(initstate);

  const changeName = () => {
    // person.fname = "Adnan";
    // person.lname = "chouhan";
    // setPerson(person);

    const newPerson = {...person}
    newPerson.fname = 'adnan'
    newPerson.lname = 'chouhan'
    setPerson(newPerson)
  };

  console.log("objectUseState Render");

  return (
    <div>
      <button onClick={changeName}>
        {person.fname} {person.lname}
      </button>
    </div>
  );
};

export default ObjectUseState;
