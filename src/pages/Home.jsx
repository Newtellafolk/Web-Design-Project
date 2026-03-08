import { blogs } from "../data/blogs"
import BlogCard from "../components/BlogCard"
import { useState } from "react"
import { Link } from "react-router-dom"

function Home() {

    const [filter, setFilter] = useState("all")

    const filteredBlogs =
        filter === "all"
            ? blogs
            : blogs.filter(b => b.category === filter)

    return (

        <div>

            {/* HERO */}
            <section
                className="h-[720px] bg-cover bg-center flex items-center justify-center"
                style={{ backgroundImage: "url('/images/banner1.jpg')" }}
            >
                <div className="bg-black/30 w-full h-full flex flex-col items-center justify-center text-white">
                    <h3 className="text-4xl">Welcome To</h3>
                    <h1 className="text-9xl font-serif">Healthy Way</h1>
                </div>
            </section>


            {/* INTRO */}
            <section className="bg-gray-100 py-16 text-center">

                <p className="max-w-3xl mx-auto text-gray-700 text-2xl leading-relaxed">
                    If you're looking to make changes or improve yourself,
                    both physically and mentally, we're happy to offer advice,
                    knowledge, and inspiration to help others achieve better health together!
                </p>

                <div className="border-t border-green-500 w-2/3 mx-auto my-8"></div>

                <h2 className="text-4xl font-serif font-semibold">
                    Blogs you might be interested in
                </h2>

            </section>


            {/* CATEGORY BUTTONS */}
            <section className="max-w-6xl mx-auto text-2xl flex flex-wrap gap-5 mt-6">

                <button
                    onClick={() => setFilter("all")}
                    className={`px-6 py-2 rounded-full border shadow
          ${filter === "all" ? "bg-white" : "bg-green-500"}`}
                >
                    All
                </button>

                <button
                    onClick={() => setFilter("food")}
                    className={`px-6 py-2 rounded-full border shadow
          ${filter === "food" ? "bg-white" : "bg-green-500"}`}
                >
                    Food for health
                </button>

                <button
                    onClick={() => setFilter("exercise")}
                    className={`px-6 py-2 rounded-full border shadow
          ${filter === "exercise" ? "bg-white" : "bg-green-500"}`}
                >
                    Exercise
                </button>

                <button
                    onClick={() => setFilter("rest")}
                    className={`px-6 py-2 rounded-full border shadow
          ${filter === "rest" ? "bg-white" : "bg-green-500"}`}
                >
                    Good Rest
                </button>

                <button
                    onClick={() => setFilter("mental")}
                    className={`px-6 py-2 rounded-full border shadow
          ${filter === "mental" ? "bg-white" : "bg-green-500"}`}>
                    Mental Health
                </button>

            </section>


            {/* BLOG GRID */}
            <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 mt-12">

                {filteredBlogs.map(blog => (
                    <BlogCard key={blog.id} blog={blog} />
                ))}

            </section>


            {/* FOOD SECTION */}
            <section className="max-w-6xl mx-auto mt-24 space-y-20">

                <div className="flex justify-between items-center">

                    <div className="max-w-md">
                        <h2 className="text-4xl font-semibold">
                            Food for Good Health
                        </h2>

                        <p className="text-gray-600 text-2xl mt-3">
                            If you're looking to make changes or improve yourself,
                            both physically and mentally, we're happy to offer advice, knowledge, and inspiration to help others achieve better health together!.
                        </p>

                        <Link
                            to="/category/food"
                            className="inline-block border border-black rounded-full px-8 py-3 mt-4 hover:bg-black hover:text-white transition"                        >
                            Read More
                        </Link>
                    </div>

                    <img
                        src="/images/food.jpg"
                        className="w-60 rounded-lg"
                    />

                </div>


                {/* EXERCISE */}

                <div className="flex justify-between items-center">

                    <img
                        src="/images/lose weight.jpg"
                        className="w-60 rounded-lg"
                    />

                    <div className="max-w-md">

                        <h2 className="text-4xl font-semibold">
                            Exercise
                        </h2>

                        <p className="text-gray-600 text-2xl mt-3">
                            Workout tips and weight loss advice.
                        </p>

                        <Link
                            to="/category/exercise"
                            className="inline-block border border-black rounded-full px-8 py-3 mt-4 hover:bg-black hover:text-white transition"                        >
                            Read More
                        </Link>

                    </div>

                </div>

                {/* REST SECTION */}

                <div className="flex justify-between items-center">

                    <div className="max-w-md">
                        <h2 className="text-4xl font-semibold">
                            Good Rest
                        </h2>

                        <p className="text-gray-600 text-2xl mt-3">
                            If you're looking to make changes or improve yourself,
                            both physically and mentally, we're happy to offer advice, knowledge, and inspiration to help others achieve better health together!.
                        </p>

                        <Link
                            to="/category/rest"
                            className="inline-block border border-black rounded-full px-8 py-3 mt-4 hover:bg-black hover:text-white transition"                        >
                            Read More
                        </Link>
                    </div>

                    <img
                        src="/images/rest.jpg"
                        className="max-w-md rounded-lg"
                    />

                </div>

                {/* Mental Health */}

                <div className="flex justify-between items-center">

                    <img
                        src="/images/mental.jpg"
                        className="w-60 rounded-lg"
                    />

                    <div className="max-w-md">

                        <h2 className="text-4xl font-semibold">
                            Mental Health
                        </h2>

                        <p className="text-gray-600 text-2xl mt-3">
                            If you're looking to make changes or improve yourself,
                            both physically and mentally, we're happy to offer advice, knowledge, and inspiration to help others achieve better health together!.
                        </p>
                        <Link
                            to="/category/mental"
                            className="inline-block border border-black rounded-full px-8 py-3 mt-4 hover:bg-black hover:text-white transition"                            >
                            Read More
                        </Link>

                    </div>

                </div>

            </section>

        </div>

    )
}

export default Home