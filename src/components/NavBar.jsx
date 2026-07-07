import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="d-flex justify-content-center align-items-center">
                <div className="w-5">
                    <Link to="/">Home</Link>
                </div>
                <div className="w-5">
                    <Link to="/about">About</Link>
                </div>
            </div>
        </nav>
    );
}