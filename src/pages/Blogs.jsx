import { blogs } from "../data/blogs"
import BlogCard from "../components/BlogCard"

function Blog() {

  return (

    <div className="px-24 mt-20">

      <h1 className="text-4xl mb-10">Blog</h1>

      <div className="grid grid-cols-3 gap-10">

        {blogs.map(blog => (
          <BlogCard key={blog.id} blog={blog} />
        ))}

      </div>

    </div>

  )

}

export default Blog