function StudentList({ students, deleteStudent }) {

    function handledelete(id) {
        deleteStudent(id);
        alert("Student deleted successfully!");
    }

    return (
        <div>

            <h2>Registered Students</h2>

            {students.length === 0 ? (
                <p>No registered students.</p>
            ) : (
                <ul>

                    {students.map((student) => (

                        <li key={student.id}>

                            <h3>Student Name: {student.name}</h3>

                            <p>Course: {student.course}</p>

                            <button
                                className="button"
                                onClick={() => handledelete(student.id)}
                            >
                                Delete
                            </button>
                        </li>

                    ))}

                </ul>
            )}

        </div>
    );
}

export default StudentList;