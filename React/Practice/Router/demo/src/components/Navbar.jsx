import { NavLink } from "react-router";

const links = [
  { text: "Home", path: "/" },
  { text: "Users", path: "/users" },
  { text: "About", path: "/about" },
];

const Navbar = () => {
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
    </div>
  );
};

export default Navbar;
