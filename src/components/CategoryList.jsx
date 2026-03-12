// import { Layers2, Pencil } from "lucide-react";

// const CategoryList = ({categories, onEditCategory, onDeleteCategory}) => {
//     return (
//         <div className="card p-4">
//             <div className="flex items-center justify-between mb-4">
//                 <h2 className="text-lg font-semibold">Category Sources</h2>
//                  <div className="border-b border-gray-200 mt-3"></div>
//             </div>

//             {/* Category list */}
//             {categories.length === 0 ? (
//                 <p className="text-gray-500">
//                     No categories added yet. Add some to get started!
//                 </p>
//             ) : (
//                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//                     {categories.map((category, index) => (
//                         <div
//                         key={category.id}
//                         className="group relative flex items-center gap-4 p-3 rounded-lg hover:bg-gray-100/60">
//                             {/* Icon/Emoji display */}
//                             <div className="w-12 h-12 flex items-center justify-center text-xl text-gray-800 bg-gray-100 rounded-full">
//                                 {category.icon ? (
//                                     <span className="text-2xl">
//                                         <img src={category.icon} alt={category.name} className="h-5 w-5" />
//                                     </span>
//                                 ) : (
//                                     <Layers2 className="text-purple-800" size={24}/>
//                                 )}
//                             </div>

//                             {/* Category Details  */}
//                             <div className="flex-1 flex items-center justify-between">
//                                 {/* Category name and type */}
//                                 <div>
//                                     <p text-sm text-gray-700 font-medium>
//                                         {category.name}
//                                     </p>
//                                     <p className="text-sm text-gray-400 mt-1 capitalize">
//                                         {category.type}
//                                     </p>
//                                 </div>
//                                 {/* Action button */}
//                                 <div className="flex items-center gap-2">
//                                     <button className="text-gray-400 hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
//                                         <Pencil size={18}/>
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             )}
//         </div>
//     )
// }

// export default CategoryList;



// import { Layers2, Pencil } from "lucide-react";

// const CategoryList = ({ categories }) => {
//     return (
//         <div className="bg-white rounded-2xl p-6 shadow-sm">
//             <h2 className="text-lg font-semibold text-gray-800">
//                 Category Sources
//             </h2>

//             <div className="border-b border-gray-200 mt-3 mb-7"></div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
//                 {categories.map((category) => (
//                     <div
//                         key={category.id}
//                         className="group flex items-center gap-5
//                                    p-6 rounded-2xl bg-gray-50
//                                    hover:bg-purple-50 transition cursor-pointer"
//                     >
//                         {/* Icon */}
//                         <div className="w-14 h-14 flex items-center justify-center
//                                         bg-white rounded-full shadow-sm">
//                             {category.icon ? (
//                                 <img
//                                     src={category.icon}
//                                     alt={category.name}
//                                     className="h-6 w-6"
//                                 />
//                             ) : (
//                                 <Layers2
//                                     size={24}
//                                     className="text-purple-700"
//                                 />
//                             )}
//                         </div>

//                         {/* Text */}
//                         <div className="flex-1">
//                             <p className="text-base font-semibold text-gray-800">
//                                 {category.name}
//                             </p>
//                             <p className="text-sm text-gray-400 capitalize mt-1">
//                                 {category.type}
//                             </p>
//                         </div>

//                         {/* Edit icon */}
//                         <button
//                             className="opacity-0 group-hover:opacity-100
//                                        text-gray-400 hover:text-blue-500
//                                        transition"
//                         >
//                             <Pencil size={18} />
//                         </button>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default CategoryList;


import { Layers2, Pencil } from "lucide-react";

const CategoryList = ({ categories, onEditCategory }) => {
    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-800">
                Category Sources
            </h2>

            <div className="border-b border-gray-200 mt-3 mb-7"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {categories.map((category) => {
                    // ✅ FIX: support both type & Type
                    const categoryType =
                        category.type || category.Type || "Unknown";

                    const isIncome =
                        categoryType.toLowerCase() === "income";

                    return (
                        <div
                            key={category.id}
                            className="group flex items-center gap-5
                                       p-6 rounded-2xl bg-gray-50
                                       hover:bg-purple-50 transition"
                        >
                            {/* Icon */}
                            <div className="w-14 h-14 flex items-center justify-center
                                            bg-white rounded-full shadow-sm">
                                {category.icon ? (
                                    <img
                                        src={category.icon}
                                        alt={category.name}
                                        className="h-6 w-6"
                                    />
                                ) : (
                                    <Layers2
                                        size={24}
                                        className="text-purple-700"
                                    />
                                )}
                            </div>

                            {/* Name + Type */}
                            <div className="flex-1">
                                <p className="text-base font-semibold text-gray-800">
                                    {category.name}
                                </p>

                                {/* FIXED badge */}
                                <span
                                    className={`inline-block mt-2 px-3 py-1
                                        rounded-full text-xs font-medium
                                        ${
                                            isIncome
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                        }`}
                                >
                                    {categoryType}
                                </span>
                            </div>

                            {/* Edit icon */}
                            <button
                            onClick={() => onEditCategory(category)}
                                className="opacity-0 group-hover:opacity-100
                                           text-gray-400 hover:text-blue-500 transition"
                            >
                                <Pencil size={18} />
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CategoryList;
