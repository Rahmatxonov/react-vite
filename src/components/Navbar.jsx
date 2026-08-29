import { NavLink } from 'react-router-dom';

function Navbar(props) {
  console.log(props);

  return (
    <nav>
      <div className="container">
        <div className="navbar flex items-center justify-between">
          <h2 className="">LOGO</h2>
          <ul className="flex items-center gap-x-[20px]">
            <NavLink to={'/'}>
              <li>Home</li>
            </NavLink>
            <NavLink to={'/about'}>
              <li>About</li>
            </NavLink>
            <NavLink to={'/contact'}>
              <li>Contact</li>
            </NavLink>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
