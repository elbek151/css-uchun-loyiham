import React, { useState } from 'react';
import "./CreateUser.css";

export default function Form() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [list, setList] = useState([]);

  const handleAdd = () => {
    if (name && age && phone) {
      setList(prev => [...prev, { name, age, phone }]);
      setName('');
      setAge('');
      setPhone('');
    }
  };

  return (
    <>
      <div className="container">
        <input
          className="inputField"
          type="text"
          placeholder="name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          className="inputField"
          type="number"
          placeholder="age"
          value={age}
          onChange={e => setAge(e.target.value)}
        />
        <input
          className="inputField"
          type="text"
          placeholder="phone number"
          value={phone}
          onChange={e => setPhone(e.target.value)}
        />
        <button className="btn" onClick={handleAdd}>+ADD</button>
      </div>
      <div className="listContainer">
        {list.map((item, i) => (
          <div key={i} className="listItem">
            {item.name} | {item.age} | {item.phone}
          </div>
        ))}
      </div>
    </>
  );
}
