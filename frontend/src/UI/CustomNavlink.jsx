import { NavLink } from "react-router-dom";

function CustomNavlink({ children, to }) {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          isActive
            ? "navLink bg-primary-100/80 text-primary-900"
            : "navLink text-seconday-600"
        }
      >
        {children}
      </NavLink>
    </li>
  );
}

export default CustomNavlink;
