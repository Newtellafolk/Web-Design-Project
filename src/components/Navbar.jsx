import { Link } from "react-router-dom"

function Navbar() {

    return (

        <nav className="grid grid-cols-3 items-center px-16 py-4 bg-white border-b sticky top-0 z-50">
            <div className="flex gap-8 text-xl justify-start">
                <Link to="/">HOME</Link>
                <div className="relative group">
                    <p className="cursor-pointer flex items-center gap-1">
                        BLOG ▾
                    </p>

                    <div className="absolute left-0 hidden group-hover:block bg-white shadow-lg mt-2 w-44 rounded-md">

                        <Link to="/category/food" className="block px-4 py-2 hover:bg-gray-100">
                            Food for Health
                        </Link>

                        <Link to="/category/exercise" className="block px-4 py-2 hover:bg-gray-100">
                            Exercise
                        </Link>

                        <Link to="/category/rest" className="block px-4 py-2 hover:bg-gray-100">
                            Good Rest
                        </Link>

                        <Link to="/category/mental" className="block px-4 py-2 hover:bg-gray-100">
                            Mental Health
                        </Link>

                    </div>
                </div>
                <Link to="/community">COMMUNITY</Link>
            </div>

            <div className="text-center leading-tight">
                <p className="text-sm border-b-1 border-green-500 inline-block px-6">
                    Blog
                </p>

                <h1 className="text-3xl">
                    Healthy Way
                </h1>
            </div>

            <div className="flex gap-8 items-center text-xl justify-end">
                <Link to="/about">ABOUT US</Link>
                <Link to="/contact">CONTACT</Link>

                <input
                    className="border rounded-full px-4 py-1 text-xl"
                    placeholder="Search Blogs..."
                />
            </div>

        </nav>
    )
}

export default Navbar