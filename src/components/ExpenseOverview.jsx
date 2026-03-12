// import { useEffect, useState } from "react";
// import { prepareExpenseLineChartData } from "../util/prepareExpenseLineChartData";
// import CustomLineChart from "./CustomLineChart";
// import { Plus } from "lucide-react";

// const ExpenseOverview = ({ transactions, onAddExpense }) => {
//     const [chartData, setChartData] = useState([]);

//     useEffect(() => {
//         setChartData(prepareExpenseLineChartData(transactions));
//     }, [transactions]);

//     return (
//         <div className="bg-white rounded-2xl p-6 shadow-sm">
//             <div className="flex justify-between items-center">
//                 <div>
//                     <h5 className="text-lg font-semibold">Expense Overview</h5>
//                     <p className="text-xs text-gray-500 whitespace-nowrap">
//                         Track your spending trends over time.
//                     </p>
//                 </div>

//                 <button
//                     className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200"
//                     onClick={onAddExpense}
//                 >
//                     <Plus size={15} /> Add Expense
//                 </button>
//             </div>

//             <CustomLineChart data={chartData} />
//         </div>
//     );
// };

// export default ExpenseOverview;


import { useEffect, useState } from "react";
import { prepareExpenseLineChartData } from "../util/prepareExpenseLineChartData";
import CustomLineChart from "./CustomLineChart";
import { Plus } from "lucide-react";

const ExpenseOverview = ({ transactions, onAddExpense }) => {
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        const result = prepareExpenseLineChartData(transactions);
        console.log("expense categories",result);
        setChartData(result);
    }, [transactions]);

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h5 className="text-lg font-semibold text-gray-800">
                        Expense Overview
                    </h5>
                    <p className="text-xs text-gray-500 mt-1 whitespace-nowrap">
                        Track your spending trends over time.
                    </p>
                </div>

                <button
                    onClick={onAddExpense}
                    className="flex items-center gap-2
                               bg-red-100 text-red-700
                               px-4 py-2 rounded-lg font-medium
                               hover:bg-red-200 transition"
                >
                    <Plus size={15} />
                    Add Expense
                </button>
            </div>

            {/* Chart */}
            <CustomLineChart data={chartData} type="expense" />

        </div>
    );
};

export default ExpenseOverview;
