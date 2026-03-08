import { useParams } from "react-router-dom"
import { blogs } from "../data/blogs"
import BlogCard from "../components/BlogCard"

function Category() {

    const { name } = useParams()

    const filtered = blogs.filter(
        b => b.category === name
    )

    const categoryInfo = {
        food: {
            title: "Food for Good Health",
            image: "/images/food.jpg",
            description:
                "If you're looking to make changes or improve yourself, both physically and mentally, we're happy to offer advice, knowledge, and inspiration to help others achieve better health together!."
        },

        exercise: {
            title: "Exercise",
            image: "/images/lose weight.jpg",
            description:
                "Workout tips and weight loss advice to help you stay active and healthy."
        },

        rest: {
            title: "Good Rest",
            image: "/images/rest.jpg",
            description:
                "Good sleep and proper rest are essential for both physical and mental health."
        },

        mental: {
            title: "Mental Health",
            image: "/images/mental.jpg",
            description:
                "Mental health is just as important as physical health."
        }
    }

    const info = categoryInfo[name]

    return (

        <div className="max-w-6xl mx-auto mt-20">

            {/* HERO */}
            <section className="grid grid-cols-2 gap-12 items-center">

                <img
                    src={info.image}
                    className="w-56"
                />

                <div>

                    <h1 className="text-5xl font-semibold mb-4">
                        {info.title}
                    </h1>

                    <p className="text-2xl text-gray-600">
                        {info.description}
                    </p>

                    <div className="border-b border-green-500 w-100 mt-6"></div>

                </div>

            </section>


            {/* TITLE */}
            <h2 className="text-4xl font-semibold mt-16 mb-6">
                I want to share with you...
            </h2>


            {/* FEATURED BLOGS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">

                {filtered.slice(0, 3).map(blog => (
                    <BlogCard key={blog.id} blog={blog} />
                ))}

            </div>


            {/* BLOG LIST */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                {filtered.slice(3).map(blog => (
                    <BlogCard key={blog.id} blog={blog} />
                ))}

            </div>
        </div>
    )

}

export default Category