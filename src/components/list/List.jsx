import React from "react";
import { people } from "../data/Data";
import getImageUrl from "../../utils/getImageUrl";


const List = ({ profession, excludeProfession }) => {
  const filteredPerson = people.filter((person) => {
    if (profession) return person.profession === profession;
    if (excludeProfession)
      return person.excludeProfession !== excludeProfession;
    return true;
  });
  return (
    <ul>
      {filteredPerson.map((person) => (
        <li key={person.id}>
          <img src={getImageUrl(person)} alt={person.name} />
          <p>
            <b>{person.name}</b>
            {" " + person.profession + " "}
            known for {person.accomplishment}
          </p>
        </li>
      ))}
    </ul>
  );
};

export default List;
