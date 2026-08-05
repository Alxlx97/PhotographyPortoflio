import {Link} from "react-router-dom";
import NavBar from "../components/NavBar";

export default function Header() {
    return (
        <div>
            <div className="flex justify-between items-center">
                <h1><Link to="/">Alex Lemieux</Link></h1>
                <NavBar />
            </div>
        </div>
    )
}