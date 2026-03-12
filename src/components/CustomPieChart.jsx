import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
} from "recharts";

const CustomPieChart = ({
    data = [],
    label,
    totalAmount,
    colors = [],
    showTextAnchor = false,
}) => {
    return (
        <div className="w-full flex flex-col items-center">

            {/* Chart */}
            <div className="w-full h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="amount"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={70}
                            outerRadius={100}
                            paddingAngle={2}
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={colors[index % colors.length]}
                                />
                            ))}
                        </Pie>

                        {/* Center text */}
                        {showTextAnchor && (
                            <>
                                <text
                                    x="50%"
                                    y="48%"
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                    className="text-sm fill-gray-500"
                                >
                                    {label}
                                </text>
                                <text
                                    x="50%"
                                    y="58%"
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                    className="text-lg font-semibold fill-gray-800"
                                >
                                    ₹{totalAmount}
                                </text>
                            </>
                        )}
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* 🔥 LEGEND (THIS IS WHAT YOU ASKED) */}
            <div className="flex items-center gap-6 mt-4">
                {data.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                        <span
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: colors[index] }}
                        />
                        <span className="text-xs text-gray-600">
                            {item.name}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CustomPieChart;
