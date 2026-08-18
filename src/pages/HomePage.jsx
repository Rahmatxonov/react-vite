import Navbar from '../components/Navbar';

export default function HomePage(props) {
  const students = props.school;

  return (
    <>
      <Navbar info={students} />
    </>
  );
}
