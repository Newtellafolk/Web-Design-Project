import { Link } from "react-router-dom"
import { useState } from "react"

function BlogCard({ blog }) {

  const [fav, setFav] = useState(false)

  return (

    <div className="bg-white shadow p-4">

      <img
        src={blog.image}
        className="w-full h-80 object-cover mb-4"
      />

      <h3 className="text-2xl font-semibold mb-2">

        {blog.title}

      </h3>

      <div className="flex flex-col items-start gap-3 mt-auto">


        <Link
          to={`/article/${blog.id}`}
          className="text-gray-500 underline"
        >

          Read More

        </Link>

        <button
          onClick={() => setFav(!fav)}
          className="text-red-500 text-3xl"
        >

          {fav ? "❤️" : "🤍"}

        </button>

      </div>

    </div>

  )

}

export default BlogCard