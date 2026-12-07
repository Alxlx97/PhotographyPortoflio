import NavBar from "../components/NavBar";

export default function Header() {
    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="bg-black text-white p-6">Alex Lemieux - Photography</h1>
                <NavBar />
            </div>
        </div>
    )
}