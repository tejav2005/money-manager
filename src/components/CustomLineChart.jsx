import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Area,
    AreaChart,
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-3 rounded-lg shadow-md border text-xs">
                <p className="font-semibold">{label}</p>
                <p className="text-green-600 font-medium">
                    Total: ₹{payload[0].value}
                </p>
            </div>
        );
    }
    return null;
};

const CustomLineChart = ({ data = [] }) => {
    if (!data.length) return null;

    return (
        <div className="mt-6">
            <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={data}>
                    {/* Gradient */}
                    <defs>
                        <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#7C3AED" stopOpacity={0.4} />
                            <stop offset="100%" stopColor="#7C3AED" stopOpacity={0.05} />
                        </linearGradient>
                    </defs>

                    {/* <CartesianGrid strokeDasharray="3 3" vertical={false} /> */}
                    <CartesianGrid stroke="transparent" />


                    <XAxis
                        dataKey="month"
                        tick={{ fontSize: 12, fill: "#6B7280" }}
                        axisLine={false}
                        tickLine={false}
                    />

                    <YAxis
                        tick={{ fontSize: 12, fill: "#6B7280" }}
                        axisLine={false}
                        tickLine={false}
                    />

                    <Tooltip content={<CustomTooltip />} />

                    <Area
                        type="monotone"
                        dataKey="totalAmount"
                        stroke="#7C3AED"
                        strokeWidth={2}
                        fill="url(#incomeGradient)"
                        dot={{ r: 3, fill: "#7C3AED" }}
                        activeDot={{ r: 5 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default CustomLineChart;
