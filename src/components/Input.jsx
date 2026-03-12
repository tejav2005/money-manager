import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const Input = ({label, value, onChange, placeholder, type, isSelect, options}) => {
    
    const [showPassword, setShowPassword] = useState(false);
    
    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
    }

    return (
        <div className="mb-4">
            <label className="text-[13px] text-slate-800 block mb-1">
                {label}
            </label>
            <div className="relative">
                {isSelect ? (
                    <select
                    className="w-full bg-transparent outline-none border border-gray-300 rounded-md py-2 px-3 text-gray-700 leading focus:outline-none focus:border-blue-500"
                    value={value}
                    onChange={(e) => onChange(e)}
                    >
                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                ) : (
                    <input
                className="w-full px-4 py-2 border-2 border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                 type={type === "password" ? (showPassword ? "text" : "password") : type}
                 placeholder={placeholder}
                 value={value} 
                 onChange={(e) => onChange(e)} />
                )}

                 {type === "password" && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer">
                        {showPassword ? (
                            <Eye 
                            size={20}
                            className="text-green-600"
                            onClick={toggleShowPassword}
                            />
                        ) : (
                            <EyeOff
                            size={20}
                            className="text-slate-400"
                            onClick={toggleShowPassword}
                            />
                        )}
                    </span>
                 )}

            </div>
        </div>
    )
}

export default Input;



// import { Eye, EyeOff } from "lucide-react";
// import { useState } from "react";

// const Input = ({ label, value = "", onChange, placeholder, type, isSelect, options = [] }) => {
//     const [showPassword, setShowPassword] = useState(false);

//     return (
//         <div className="mb-4">
//             <label className="text-[13px] text-slate-800 block mb-1">
//                 {label}
//             </label>

//             <div className="relative">
//                 {isSelect ? (
//                     <select
//                         className="w-full border border-gray-300 rounded-md py-2 px-3"
//                         value={value}
//                         onChange={(e) => onChange(e.target.value)}   // ✅ FIX
//                     >
//                         {options.map((option) => (
//                             <option key={option.value} value={option.value}>
//                                 {option.label}
//                             </option>
//                         ))}
//                     </select>
//                 ) : (
//                     <input
//                         className="w-full px-4 py-2 border-2 border-gray-400 rounded-lg"
//                         type={type === "password" ? (showPassword ? "text" : "password") : type}
//                         placeholder={placeholder}
//                         value={value}
//                         onChange={(e) => onChange(e.target.value)} // ✅ FIX
//                     />
//                 )}

//                 {type === "password" && (
//                     <span
//                         className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
//                         onClick={() => setShowPassword(!showPassword)}
//                     >
//                         {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
//                     </span>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default Input;



// import { Eye, EyeOff } from "lucide-react";
// import { useState } from "react";

// const Input = ({
//     label,
//     value = "",
//     onChange,
//     placeholder,
//     type = "text",
//     isSelect = false,
//     options = [],
// }) => {
//     const [showPassword, setShowPassword] = useState(false);

//     return (
//         <div className="mb-4">
//             {label && (
//                 <label className="text-[13px] text-slate-800 block mb-1">
//                     {label}
//                 </label>
//             )}

//             <div className="relative">
//                 {isSelect ? (
//                     <select
//                         className="w-full bg-transparent outline-none border border-gray-300 rounded-md py-2 px-3 text-gray-700"
//                         value={value}
//                         onChange={(e) => onChange(e.target.value)}
//                     >
//                         <option value="">Select</option>
//                         {options.map((option) => (
//                             <option key={option.value} value={option.value}>
//                                 {option.label}
//                             </option>
//                         ))}
//                     </select>
//                 ) : (
//                     <input
//                         className="w-full px-4 py-2 border-2 border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
//                         type={
//                             type === "password"
//                                 ? showPassword
//                                     ? "text"
//                                     : "password"
//                                 : type
//                         }
//                         placeholder={placeholder}
//                         value={value}
//                         onChange={(e) => onChange(e.target.value)}
//                     />
//                 )}

//                 {type === "password" && (
//                     <span
//                         className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
//                         onClick={() => setShowPassword(!showPassword)}
//                     >
//                         {showPassword ? (
//                             <Eye size={18} />
//                         ) : (
//                             <EyeOff size={18} />
//                         )}
//                     </span>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default Input;
