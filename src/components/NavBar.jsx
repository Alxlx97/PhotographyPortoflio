import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav>
            <div className="navbar navbar-dark bg-dark flex justify-around align-items-center">
                <div>
                    <Link className="text-white" to="/about">About</Link>
                </div>
                <div className="w-[5%]">
                    <Link className="text-white" to="/contact">Contact</Link>
                </div>
            </div>
        </nav>
    );
}