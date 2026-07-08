import { useState } from "react";

function StudentForm({ addStudent }) {

    const [name, setName] = useState("");
    const [course, setCourse] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (name === "" || course === "") {
            alert("Please complete all fields.");
            return;
        }

        addStudent({
            id: Date.now(),
            name,
            course,
        });

        setName("");
        setCourse("");
    }

    return (
        <form onSubmit={handleSubmit}>

            <h2>Registration Form</h2>

            <input
                type="text"
                placeholder="Student Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="text"
                placeholder="Course"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
            />

            <button type="submit">
                Add Student
            </button>

        </form>
    );
}

export default StudentForm;