import { useState } from "react";
import { useEffect } from "react";
import StudentForm from "./components/student_form";
import StudentList from "./components/students_list";
import StudentCounter from "./components/student_counter";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [students, setStudents] = useState([]);

  useEffect(() => {
    document.title = "Student App";
  }, []);

  function handleLogin(e) {
    e.preventDefault();

    if (username === "admin" && password === "admin123") {
      setIsLoggedIn(true);
      setIsAdmin(true);

      setUsername("");
      setPassword("");
    } else {
      alert("Invalid username or password!");
    }
  }

  function handleLogout() {
    setIsLoggedIn(false);
    setIsAdmin(false);
  }

  function addStudent(student) {
    setStudents([...students, student]);
  }

  function deleteStudent(id) {
    setStudents(
      students.filter((student) => student.id !== id)
    );
  }

  return (
    <div className="container">

      {!isLoggedIn ? (

        <>
          <h1>Student Registration System</h1>

          <h2>Administrator Login</h2>

          <form onSubmit={handleLogin}>

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">
              Login
            </button>

          </form>
        </>

      ) : (

        <>
          <h1>Student Directory</h1>

          <button onClick={handleLogout}>
            Logout
          </button>

          <br /><br />

          <StudentForm addStudent={addStudent} />

          <StudentCounter total={students.length} />

          <StudentList
            students={students}
            deleteStudent={deleteStudent}
          />

          <Footer />

        </>

      )}

    </div>
  );
}

export default App;