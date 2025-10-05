import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return <h2 className="text-center mt-4">About Page</h2>;
}

function Contact() {
  return <h2 className="text-center mt-4">Contact Page</h2>;
}

function Home() {
  return (
    <div className="text-center">
      <div className="p-5 mb-4 bg-light rounded-3 shadow-sm">
        <h2 className="display-5 fw-bold">Welcome to the Home Page</h2>
        <p className="lead">Explore the resources and navigate through sections below.</p>
      </div>

      <div className="d-grid gap-3 col-6 mx-auto mb-4">
        <a
          href="https://react.dev"
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary btn-lg"
        >
          Go to React Docs
        </a>
        <a
          href="/files/guide.pdf"
          target="_blank"
          className="btn btn-success btn-lg"
        >
          📄 Download Guide (PDF)
        </a>
        <a
          href="/files/manual.docx"
          target="_blank"
          className="btn btn-warning btn-lg"
        >
          📘 View Manual
        </a>
        <a href="#section1" className="btn btn-outline-info btn-lg">
          🔽 Jump to Section 1
        </a>
        <a href="#section2" className="btn btn-outline-secondary btn-lg">
          🔽 Jump to Section 2
        </a>
      </div>

      <div className="container my-5" id="section1">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="card-title">Section 1</h3>
            <p className="card-text">
              This is a specific point in the page with Bootstrap styling applied.
            </p>
          </div>
        </div>
      </div>

      <div className="container my-5" id="section2">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="card-title">Section 2</h3>
            <p className="card-text">
              Another section to demonstrate smooth scrolling and styled layout.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" to="/">My React Lab</Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/services">Services</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
