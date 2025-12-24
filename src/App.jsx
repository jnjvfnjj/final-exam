import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';

function App() {
    return (
        <Router>
            <div className="App">
                {/* Навигация как на картинке */}
                <nav className="navbar navbar-expand-lg" style={{ backgroundColor: '#2E7D32' }}>
                    <div className="container">
            <span className="navbar-brand text-white fw-bold">
              <i className="bi bi-mortarboard me-2"></i>
              Student Catalog
            </span>
                        <div className="navbar-nav">
                            <a className="nav-link text-white" href="/">
                                <i className="bi bi-house-door me-1"></i>
                                Home
                            </a>
                        </div>
                    </div>
                </nav>

                <Routes>
                    <Route path="/" element={<StudentList />} />
                    <Route path="/student/:id" element={<StudentDetail />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;