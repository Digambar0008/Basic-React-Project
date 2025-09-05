import ThemeBtn from "./ThemeBtn";

export default function Card() {
    return (
        <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden mx-auto mt-10">


            {/* Image */}
            <div className="w-full aspect-[16/9]">
                <img
                    src="sunset-pool.jpg"
                    alt="Sunset by the pool"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Price Button */}
            <div className="flex justify-end px-5 -mt-10">
                <button className="bg-blue-500 text-white px-4 py-2 rounded border border-blue-700 relative top-12">
                    $50000
                </button>
            </div>

            {/* Content */}
            <div className="p-10 mt-5">
                <h2 className="text-2xl font-semibold text-black">Book your Resort now!</h2>
                <p className="text-gray-600 mt-2">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita nemo
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime.
                </p>
            </div>
        </div>
    );
}
