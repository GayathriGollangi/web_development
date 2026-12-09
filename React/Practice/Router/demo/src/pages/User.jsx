import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

const User = () => {
  const [user, setUser] = useState(null);
  const { id } = useParams();
  const fetchData = async (id) => {
    try {
      const response = await fetch(`https://reqres.in/api/users/${id}`);
      const data = await response.json();
      console.log(data.data);
      setUser(data?.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData(id);
  }, [id]);
  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <img src={user.avatar} alt="avatar" />
      <h2>{user.first_name}</h2>
      <h2>{user.last_name}</h2>
      <p>{user.email}</p>
      <Link to="/users">
        <button>Go back</button>
      </Link>
    </div>
  );
};

export default User;
