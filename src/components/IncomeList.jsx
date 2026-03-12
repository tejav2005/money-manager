import { Download, LoaderCircle, Mail } from "lucide-react";
import TransactionInfoCard from "./TransactionInfoCard";
import moment from "moment";
import { useState } from "react";

const IncomeList = ({ transactions, onDelete, onDownload, onEmail }) => {
    const [loading, setLoading] = useState(false);
    const handleEmail = async () => {
        setLoading(true);
        try {
            await onEmail();
        }finally{
            setLoading(false);
        }
    }
    const handleDownload = async () => {
        setLoading(true);
        try {
            await onDownload();
        }finally {
            setLoading(false);
        }
    }

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm">

            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <h5 className="text-lg font-semibold text-gray-800">
                    Income Sources
                </h5>

                <div className="flex items-center gap-3">
                    <button
                        disabled={loading}
                        className="flex items-center gap-1 px-3 py-1.5
                                   border rounded-md text-sm font-medium
                                   text-gray-700 hover:bg-gray-50"
                        onClick={handleEmail}           
                    >
                        {loading ? (
                            <>
                            <LoaderCircle className="w-4 h-4 animate-spin"/>
                             Emailing... 
                            </>
                        ) : (
                            <>
                            <Mail size={14} />
                            Email 
                            </>
                        )}
                    </button>

                    <button
                        disabled={loading}
                        className="flex items-center gap-1 px-3 py-1.5
                                   border rounded-md text-sm font-medium
                                   text-gray-700 hover:bg-gray-50"
                        onClick={handleDownload}           
                    >
                        {loading ? (
                            <>
                            <LoaderCircle className="w-4 h-4 animate-spin"/>
                             Downloading... 
                            </>
                        ) : (
                            <>
                            <Download size={14} />
                             Download 
                            </>
                        )}

                        
                    </button>
                </div>
            </div>

            {/* 🔥 SAME LINE AS CATEGORY */}
            <hr className="border-gray-200 mb-6" />

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {transactions.map((income) => (
                    <TransactionInfoCard
                        key={income.id}
                        title={income.name}
                        icon={income.icon}
                        date={moment(income.date).format("Do MMM YYYY")}
                        amount={income.amount}
                        type="income"
                        onDelete={() => onDelete(income.id)}
                    />
                ))}
            </div>
        </div>
    );
};

export default IncomeList;
