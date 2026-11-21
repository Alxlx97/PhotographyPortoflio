
import NavBar from "../components/NavBar";

export default function Header() {
    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1><a href="#">Alex Lemieux</a></h1>
                <NavBar />
            </div>
        </div>
    )
}