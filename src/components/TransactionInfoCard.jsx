import { Trash2, TrendingUp, TrendingDown, UtensilsCrossed } from "lucide-react";
import { addThousandsSeparator } from "../util/util";

const TransactionInfoCard = ({
    icon,
    title,
    date,
    amount,
    type,
    hideDeleteBtn,
    onDelete,
}) => {
    const amountStyles =
        type === "income"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700";

    return (
        <div
            className="group flex items-center justify-between
                       p-5 rounded-2xl bg-gray-50
                       hover:bg-gray-100 transition"
        >
            {/* Left */}
            <div className="flex items-center gap-4">
                <div className="w-14 h-14 flex items-center justify-center
                                bg-white rounded-full shadow-sm">
                    {icon ? (
                        <img src={icon} alt={title} className="w-7 h-7" />
                    ) : (
                        <UtensilsCrossed className="text-purple-500" />
                    )}
                </div>

                <div>
                    <p className="text-sm font-semibold text-gray-800">
                        {title}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                        {date}
                    </p>
                </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3">
                <div
                    className={`flex items-center gap-1
                                px-3 py-1.5 rounded-full
                                text-xs font-semibold ${amountStyles}`}
                >
                    + ₹{addThousandsSeparator(amount)}
                    {type === "income" ? (
                        <TrendingUp size={14} />
                    ) : (
                        <TrendingDown size={14} />
                    )}
                </div>

                {!hideDeleteBtn && (
                    <button
                        onClick={onDelete}
                        className="opacity-0 group-hover:opacity-100
                                   text-gray-400 hover:text-red-600 transition"
                    >
                        <Trash2 size={16} />
                    </button>
                )}
            </div>
        </div>
    );
};

export default TransactionInfoCard;
