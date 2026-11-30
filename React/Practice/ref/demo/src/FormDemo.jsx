import React, { useState } from "react";

const initialDetails = {
  username: "",
  gender: "",
  isMarried: "no",
};

const FormDemo = () => {
  const [formData, setFormData] = useState(initialDetails);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
    setFormData(initialDetails);
  };

  return (
    <div>
      <form action="submit" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="enter ur username"
          name="username"
          onChange={handleChange}
          value={formData.username}
        />
        <select name="gender" onChange={handleChange} value={formData.gender}>
          <option value="male">male</option>
          <option value="female">female</option>
        </select>
        <input
          type="radio"
          name="isMarried"
          value="yes"
          onChange={handleChange}
        />
        yes
        <input
          type="radio"
          name="isMarried"
          value="no"
          onChange={handleChange}
          checked
        />
        no
        <input type="submit" />
      </form>
    </div>
  );
};

export default FormDemo;
