import React, { useState } from 'react';
import { students } from '../data/students';
import StudentCard from './StudentCard';

const StudentList = () => {
    const [visibleCount, setVisibleCount] = useState(10);

    const visibleStudents = students.slice(0, visibleCount);

    return (
        <div className="container mt-4">
            <div className="row g-4">
                {visibleStudents.map(student => (
                    <div
                        key={student.id}
                        className="col-12 col-sm-6 col-md-4 col-lg-3"
                    >
                        <StudentCard student={student} />
                    </div>
                ))}
            </div>

            {visibleCount < students.length && (
                <div className="text-center mt-4">
                    <button
                        className="btn btn-primary px-4"
                        onClick={() => setVisibleCount(20)}
                    >
                        See more
                    </button>
                </div>
            )}
        </div>
    );
};

export default StudentList;
