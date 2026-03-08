import { useParams } from "react-router-dom"
import { blogs } from "../data/blogs"

function Article() {

    const { id } = useParams()

    const blog = blogs.find(
        b => b.id === Number(id)
    )

    return (

        <div className="px-32 mt-20">

            <h1 className="text-4xl mb-6">

                {blog.title}

            </h1>
        <div className="flex gap-12">

            <img
                src={blog.image}
                className="w-96 mb-6"
            />

            <p className="mb-6 leading-8 text-3xl">

                {blog.description}

            </p>
        </div>

        </div>

    )

}

export default Article