import { NavLink } from "react-router";
import { useGlobalContext } from "../context/AuthContextProvider";
import { ToastContainer, toast } from "react-toastify";

const links = [
  { text: "Home", path: "/" },
  { text: "Users", path: "/users" },
  { text: "About", path: "/about" },
];

const Navbar = () => {
  const { isAuth, login, logout } = useGlobalContext();
  return (
    <div>
      {links.map((link) => {
        return (
          <NavLink
            key={link.path}
            to={link.path}
            style={({ isActive }) => ({
              color: isActive ? "blue" : "black",
              textDecoration: isActive ? "underline" : "none",
              margin: "10px",
            })}
          >
            <h2>{link.text}</h2>
          </NavLink>
        );
      })}
      <p>user logged in {isAuth ? "yes" : "No"}</p>
      {isAuth ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <button onClick={login}>Login</button>
      )}
    </div>
  );
};

export default Navbar;
