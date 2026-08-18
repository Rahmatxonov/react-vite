import React from 'react';
import { Link } from 'react-router-dom';

function Navbar(props) {
  console.log(props);

  return (
    <nav>
      <div className="container">
        <div className="navbar">
          <h1>LOGO</h1>
          <ul>
            <Link to="/">
              <li>HOME</li>
            </Link>
            <Link to="/about">
              <li>ABOUT</li>
            </Link>
            <Link to="/contact">
              <li>CONTACT</li>
            </Link>
          </ul>
          <p>Info: {props.info}</p>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
