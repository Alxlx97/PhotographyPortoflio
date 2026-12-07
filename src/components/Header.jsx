import NavBar from "../components/NavBar";

export default function Header() {
    return (
        <div>
            <div className="flex justify-between items-center gap-2 mb-8">
                <h1 className="bg-black text-white p-6 max-sm:p-4 max-sm:text-2xl">Alex Lemieux - Photography</h1>
                <NavBar />
            </div>
        </div>
    )
}