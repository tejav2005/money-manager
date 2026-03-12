import { Download, LoaderCircle, Mail } from "lucide-react";
import TransactionInfoCard from "./TransactionInfoCard";
import moment from "moment";
import { useState } from "react";

const ExpenseList = ({ transactions, onDelete, onDownload, onEmail }) => {
    const [loading, setLoading] = useState(false);

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between mb-4">
                <h5 className="text-lg font-semibold">Expense Sources</h5>

                <div className="flex gap-3">
                    <button onClick={onEmail} className="btn-outline">
                        <Mail size={14} /> Email
                    </button>
                    <button onClick={onDownload} className="btn-outline">
                        <Download size={14} /> Download
                    </button>
                </div>
            </div>

            <hr className="mb-6" />

            <div className="grid md:grid-cols-2 gap-6">
                {transactions.map((e) => (
                    <TransactionInfoCard
                        key={e.id}
                        title={e.name}
                        icon={e.icon}
                        date={moment(e.date).format("Do MMM YYYY")}
                        amount={e.amount}
                        type="expense"
                        onDelete={() => onDelete(e.id)}
                    />
                ))}
            </div>
        </div>
    );
};

export default ExpenseList;
