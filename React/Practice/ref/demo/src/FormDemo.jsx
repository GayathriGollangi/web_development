import React, { useState } from "react";

const initialDetails = {
  username: "",
  gender: "",
  isMarried: "no",
  favCols: [
    { color: "Red", checked: false },
    { color: "Blue", checked: false },
    { color: "Green", checked: false },
  ],
};

const FormDemo = () => {
  const [formData, setFormData] = useState(initialDetails);

  const handleChange = (event, index) => {
    const { name, value, checked } = event.target;

    if (name === "favCols") {
      const newFavCols = [...formData.favCols];
      newFavCols[index].checked = checked;

      setFormData({ ...formData, favCols: newFavCols });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
    setFormData(initialDetails);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="enter ur username"
          name="username"
          onChange={handleChange}
          value={formData.username}
        />
        <br />
        <select name="gender" onChange={handleChange} value={formData.gender}>
          <option value="">Select Gender</option>
          <option value="male">male</option>
          <option value="female">female</option>
        </select>
        <br />
        <input
          type="radio"
          name="isMarried"
          value="yes"
          checked={formData.isMarried === "yes"}
          onChange={handleChange}
        />
        yes
        <input
          type="radio"
          name="isMarried"
          value="no"
          checked={formData.isMarried === "no"}
          onChange={handleChange}
        />
        no
        <br />
        {formData.favCols.map((colorObj, index) => {
          return (
            <label key={colorObj.color}>
              <input
                type="checkbox"
                name="favCols"
                checked={colorObj.checked}
                onChange={(e) => handleChange(e, index)}
              />
              {colorObj.color}
            </label>
          );
        })}
        <br />
        <input type="submit" />
      </form>
    </div>
  );
};

export default FormDemo;
