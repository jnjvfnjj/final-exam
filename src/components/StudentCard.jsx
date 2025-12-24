import React from 'react';
import { useNavigate } from 'react-router-dom';

const StudentCard = ({ student }) => {
    const navigate = useNavigate();

    return (
        <div
            className="card h-100 text-center shadow-sm"
            style={{ borderRadius: '10px', cursor: 'pointer' }}
        >
            <div className="card-body d-flex flex-column align-items-center">
                {/* Avatar */}
                <img
                    src={student.image}
                    alt={student.fullName}
                    className="rounded-circle mb-3"
                    style={{
                        width: '120px',
                        height: '120px',
                        objectFit: 'cover'
                    }}
                />

                {/* Name */}
                <h6 className="fw-bold mb-2">
                    {student.fullName}
                </h6>

                {/* Group */}
                <p className="text-muted mb-3" style={{ fontSize: '0.9rem' }}>
                    Group: {student.group}
                </p>

                {/* Badges */}
                <div className="d-flex gap-2 mb-3">
          <span className="badge bg-primary px-3 py-2">
            Year {student.year}
          </span>
                    <span className="badge bg-success px-3 py-2">
            {student.gpa}
          </span>
                </div>

                {/* Button */}
                <button
                    className="btn btn-primary w-100 mt-auto"
                    onClick={() => navigate(`/student/${student.id}`)}
                >
                    View details
                </button>
            </div>
        </div>
    );
};

export default StudentCard;
