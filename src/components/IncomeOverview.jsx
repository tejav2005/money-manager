import { useEffect, useState } from "react";
import { prepareIncomeLineChartData } from "../util/prepareIncomeLineChartData";
import CustomLineChart from "./CustomLineChart";
import { Plus } from "lucide-react";


const IncomeOverview = ({ transactions, onAddIncome }) => {
    
    const [chartData, setChartData] = useState([]);
    useEffect(() => {
        const result = prepareIncomeLineChartData(transactions);
        console.log(result);
        setChartData(result);

        return () => {};
    }, [transactions]);
    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
                
                {/* Left content */}
                <div>
                    <h5 className="text-lg font-semibold text-gray-800">
                        Income Overview
                    </h5>
                    {/* <p className="text-sm text-gray-500 mt-1 max-w-sm"> */}
                    <p className="text-xs text-gray-500 mt-1 whitespace-nowrap">
                        Track your earnings over time and analyze your income trends.
                    </p>
                </div>

                <button className="flex items-center gap-2
                        bg-green-100 text-green-700
                        px-4 py-2 rounded-lg font-medium
                        hover:bg-green-200 transition" 
                        onClick={onAddIncome}>
                            <Plus size={15} className="text-lg"/> Add Income
                        </button>
            </div>

            {/* Right chart placeholder */}
            <div className="text-sm text-gray-500">
                   <CustomLineChart data={chartData}/>       
            </div>
        </div>
    );
};

export default IncomeOverview;
