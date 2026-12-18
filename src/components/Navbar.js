import React from "react";

const links = [
  ["about", "About"],
  ["education", "Education"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["travel", "Travel"],
  ["photos", "Photos"],
  ["blog", "Blogs"],
  ["contact", "Contact"],
];

const Navbar = () => (
  <nav className="navbar">
    {links.map(([id, label]) => (
      <a key={id} href={`#${id}`}>
        {label}
      </a>
    ))}
  </nav>
);

export default Navbar;
