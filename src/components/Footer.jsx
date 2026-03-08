function Footer() {

    return (

        <footer className="flex justify-between items-center px-20 py-6 border-t mt-20 bg-white">

            <div className="text-center">
                <p className="text-sm">Blog</p>
                <div className="border-t border-green-500 "></div>
                <h2 className="text-xl">Healthy Way</h2>
            </div>

            <p className="text-xl">

                © 2026 Healthy Way Blog Inc.

            </p>

            <div className="flex gap-4">

                <img src="/images/facebook.jpg" className="w-6" />
                <img src="/images/ig.jpg" className="w-6" />
                <img src="/images/youtube.jpg" className="w-6" />

            </div>

        </footer>

    )

}

export default Footer