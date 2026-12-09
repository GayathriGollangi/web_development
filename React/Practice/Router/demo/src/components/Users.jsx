import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const Users = () => {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const response = await fetch("https://reqres.in/api/users");
      const data = await response.json();
      console.log(data.data);
      setData(data?.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
      Users
      {data.map((element) => {
        return (
          <div key={element.id}>
            <img src={element.avatar} alt="avatar" />
            <h2>{element.first_name}</h2>
            <Link to={`/user/${element.id}`}>View User</Link>
          </div>
        );
      })}
    </div>
  );
};

export default Users;
