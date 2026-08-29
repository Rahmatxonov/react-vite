import React from 'react';
import { useState } from 'react';
import Navbar from '../components/Navbar';

const HomePage = () => {
  const [student, setStudent] = useState([
    {
      id: 1,
      name: 'Ali',
      age: 12,
    },
    {
      id: 2,
      name: 'Javohir',
      age: 14,
    },
  ]);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [editId, setEditId] = useState(null);

  // create
  function addStudent(e) {
    e.preventDefault();

    if (!name || !age) {
      alert("Iltimos ma'lumot kiriting");
      return;
    }
    const newStudent = {
      id: Date.now(),
      name: name,
      age: age,
    };

    setStudent([...student, newStudent]);
  }

  // delete
  function deleteStudent(id) {
    const newStudents = student.filter((stud) => stud.id !== id);

    setStudent(newStudents);
  }

  // edit
  function editStudent(student) {
    setName(student.name);
    setAge(student.age);
    setEditId(student.id);
  }

  // update
  function updateStudent(e) {
    e.preventDefault();

    const newUpdateStudent = student.map((item) => {
      if (item.id === editId) {
        return {
          ...student,
          name: name,
          age: age,
        };

        return student;
      }
    });

    setStudent(newUpdateStudent);
  }

  return (
    <div className="container">
      <Navbar />
      <h1 className="text-center text-[blue] text-[30px] uppercase">
        Student CRUD
      </h1>

      <form
        onSubmit={editId ? updateStudent : addStudent}
        className="w-[400px] bg-blue-400 mx-auto m-[50px] p-5 "
      >
        <input
          className="w-full p-3 border-2 border-black mt-2 outline-none rounded-[10px]"
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
          placeholder="Student name"
        />
        <br />
        <input
          className="w-full p-3 border-2 border-black mt-2 outline-none rounded-[10px]"
          onChange={(e) => setAge(e.target.value)}
          value={age}
          type="number"
          placeholder="Student age"
        />
        <br />
        <button
          className="w-full h-[40px] bg-green-600 mt-[10px] rounded-[10px] text-white"
          type="submit"
        >
          {editId ? 'Save' : 'Add student'}
        </button>
      </form>
      {/* READ */}
      <div className="flex items-center gap-x-[10px]">
        {student.map((student, index) => {
          return (
            <div className="w-[200px] h-[100px] bg-yellow-300 p-3" key={index}>
              <h3>Name: {student.name}</h3>
              <p>Age: {student.age}</p>
              <div className="flex gap-x-[10px] mt-[6px]">
                <button
                  className="bg-blue-600"
                  onClick={() => editStudent(student)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-600"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HomePage;
