function Community() {
    return (
        <div className="max-w-6xl mx-auto mt-20">

            <div className="flex items-center gap-20">

                <div className="flex flex-col gap-4">

                    <h3 className="text-3xl">
                        Welcome to Our
                    </h3>

                    <h1 className="text-8xl font-bold">
                        Community !
                    </h1>

                    <div className="w-120 h-[2px] bg-green-500 my-5"></div>

                    <button className="text-2xl border border-black rounded-full px-8 py-3 w-fit hover:bg-black hover:text-white transition">
                        JOIN NOW!
                    </button>

                </div>

                <img
                    src="/images/community.jpg"
                    className="w-[500px] h-[600px] object-cover"
                    alt="community"
                />

            </div>

        </div>
    );
}

export default Community;