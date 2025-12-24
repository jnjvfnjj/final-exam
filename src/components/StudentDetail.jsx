import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { students } from '../data/students';

const StudentDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const student = students.find(s => s.id === parseInt(id));

    if (!student) {
        return (
            <div className="alert alert-danger m-4">
                Student not found!
                <button onClick={() => navigate('/')} className="btn btn-link">
                    Back to list
                </button>
            </div>
        );
    }

    // Получаем фото в большем размере
    const getLargeImage = (imageUrl) => {
        return imageUrl.replace('w=400&h=400', 'w=600&h=600');
    };

    return (
        <div className="container py-4">
            <button
                onClick={() => navigate('/')}
                className="btn btn-link text-decoration-none mb-4 d-flex align-items-center"
                style={{ color: '#28a745', padding: 0 }}
            >
                <i className="bi bi-arrow-left me-2"></i>
                Back to list
            </button>

            <div className="card border-0 shadow-lg">
                <div className="row g-0">
                    {/* Левая часть - большая фото */}
                    <div className="col-md-5">
                        <div style={{
                            height: '100%',
                            minHeight: '500px',
                            overflow: 'hidden'
                        }}>
                            <img
                                src={getLargeImage(student.image)}
                                alt={student.fullName}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    objectPosition: 'center'
                                }}
                            />
                        </div>
                    </div>

                    {/* Правая часть - информация */}
                    <div className="col-md-7">
                        <div className="p-5">
                            <h1 className="mb-4" style={{ color: '#333' }}>
                                {student.fullName}
                            </h1>

                            <div className="row mb-4">
                                <div className="col-6 mb-3">
                                    <div className="d-flex align-items-center">
                                        <div className="rounded-circle bg-light d-flex align-items-center justify-content-center me-3"
                                             style={{ width: '50px', height: '50px' }}>
                                            <i className="bi bi-person-fill" style={{ color: '#28a745', fontSize: '1.2rem' }}></i>
                                        </div>
                                        <div>
                                            <div className="text-muted small">Student ID</div>
                                            <div className="h5 mb-0" style={{ color: '#333' }}>#{student.id}</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-6 mb-3">
                                    <div className="d-flex align-items-center">
                                        <div className="rounded-circle bg-light d-flex align-items-center justify-content-center me-3"
                                             style={{ width: '50px', height: '50px' }}>
                                            <i className="bi bi-people-fill" style={{ color: '#007bff', fontSize: '1.2rem' }}></i>
                                        </div>
                                        <div>
                                            <div className="text-muted small">Group</div>
                                            <div className="h5 mb-0" style={{ color: '#333' }}>{student.group}</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-6 mb-3">
                                    <div className="d-flex align-items-center">
                                        <div className="rounded-circle bg-light d-flex align-items-center justify-content-center me-3"
                                             style={{ width: '50px', height: '50px' }}>
                                            <i className="bi bi-calendar-fill" style={{ color: '#ffc107', fontSize: '1.2rem' }}></i>
                                        </div>
                                        <div>
                                            <div className="text-muted small">Year of Study</div>
                                            <div className="h5 mb-0" style={{ color: '#333' }}>{student.year}</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-6 mb-3">
                                    <div className="d-flex align-items-center">
                                        <div className="rounded-circle bg-light d-flex align-items-center justify-content-center me-3"
                                             style={{ width: '50px', height: '50px' }}>
                                            <i className="bi bi-star-fill" style={{
                                                color: student.gpa >= 3.5 ? '#28a745' :
                                                    student.gpa >= 3.0 ? '#ffc107' : '#dc3545',
                                                fontSize: '1.2rem'
                                            }}></i>
                                        </div>
                                        <div>
                                            <div className="text-muted small">GPA Score</div>
                                            <div className="h5 mb-0" style={{
                                                color: student.gpa >= 3.5 ? '#28a745' :
                                                    student.gpa >= 3.0 ? '#ffc107' : '#dc3545'
                                            }}>
                                                {student.gpa}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Прогресс бар GPA */}
                            <div className="mb-5">
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="text-muted">Academic Performance</span>
                                    <span className="fw-bold">{student.gpa}/4.0</span>
                                </div>
                                <div className="progress" style={{ height: '12px', borderRadius: '6px' }}>
                                    <div
                                        className="progress-bar"
                                        style={{
                                            width: `${(student.gpa / 4) * 100}%`,
                                            backgroundColor: student.gpa >= 3.5 ? '#28a745' :
                                                student.gpa >= 3.0 ? '#ffc107' : '#dc3545',
                                            borderRadius: '6px'
                                        }}
                                    ></div>
                                </div>
                            </div>

                            {/* Контактная информация */}
                            <div className="p-4 rounded" style={{ backgroundColor: '#f8f9fa' }}>
                                <h5 className="mb-3" style={{ color: '#333' }}>Contact Information</h5>
                                <div className="row">
                                    <div className="col-md-6 mb-2">
                                        <i className="bi bi-envelope me-2" style={{ color: '#28a745' }}></i>
                                        <span>{student.fullName.toLowerCase().replace(/\s+/g, '.')}@university.edu</span>
                                    </div>
                                    <div className="col-md-6 mb-2">
                                        <i className="bi bi-telephone me-2" style={{ color: '#28a745' }}></i>
                                        <span>+7 (777) 123-45-67</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDetail;