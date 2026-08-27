import { Link } from 'react-router-dom';

function Navbar(props) {
  console.log(props);

  return (
    <nav>
      <div className="container">
        <div className="navbar">
          <h2 className="text-[#881919] bg-black text-center lowercase">
            LOGO
          </h2>
          <ul>
            <Link to={'/'}>
              <li>Home</li>
            </Link>
            <Link to={'/about'}>
              <li>About</li>
            </Link>
            <Link to={'/contact'}>
              <li>Contact</li>
            </Link>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
