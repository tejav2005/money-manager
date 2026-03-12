import { addThousandsSeparator } from "../util/util.js";
import CustomPieChart from "./CustomPieChart.jsx";

const FinanceOverview = ({totalBalance, totalIncome, totalExpense}) => {
    // const COLORS = ["#59168B", "#a0090e", "#016630"];
    const COLORS = [
        "#FACC15", // Total Balance
        "#22C55E", // Total Income
        "#EF4444", // Total Expense
    ];

    const balanceData = [
        { name: "Total Balance", amount: totalBalance },
        { name: "Total Expenses", amount: totalExpense},
        { name: "Total Income", amount: totalIncome },
    ];
    
    return (
        <div className="card">
            <div className="flex items-center justify-between">
                <h5 className="text-lg">Financial Overview</h5>
            </div>

            <CustomPieChart 
            data={balanceData}
            label="Total Balance"
            totalAmount={`${addThousandsSeparator(totalBalance)}`}
            colors={COLORS}
            showTextAnchor
            />
        </div>
    )
}

export default FinanceOverview;