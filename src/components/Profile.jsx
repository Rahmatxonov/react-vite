import { useContext } from 'react';
import { UserProvide } from '../pages/HomePage';

const Profile = () => {
  const user = useContext(UserProvide);

  return (
    <div>
      <h1>Salom {user.name}</h1>
      <p>Yoshi: {user.age}</p>
    </div>
  );
};

export default Profile;
