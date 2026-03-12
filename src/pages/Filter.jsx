import { PlayCircle, Search } from "lucide-react";
import Dashboard from "../components/Dashboard";
import { useUser } from "../hooks/useUser";
import { useState } from "react";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import toast from "react-hot-toast";
import TransactionInfoCard from "../components/TransactionInfoCard";
import moment from "moment/moment";

const Filter = () => {
    useUser();
    const [type, setType] = useState("income");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [keyword, setKeyword] = useState("");
    const [sortField, setSortField] = useState("date");
    const [sortOrder, setSortOrder] = useState("asc");
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axiosConfig.post(API_ENDPOINTS.APPLY_FILTERS, {
                type,
                startDate, 
                endDate,
                keyword,
                sortField,
                sortOrder
            });
            console.log('transactions:', response.data);
            setTransactions(response.data);
        }catch(error) {
            console.error('Failed to fetch transactions:', error);
            toast.error(error.message || "Failed to fetch transactions. Please try again.");
        }finally {
            setLoading(false);
        }
    }

    return (
        <Dashboard activeMenu="Filters">
            <div className="my-5 mx-auto">
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                    
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                        <h5 className="text-lg font-semibold text-gray-800">
                            Filter Transactions
                        </h5>
                    </div>

                    {/* Divider line (same as Category) */}
                    <hr className="border-gray-200 mb-6" />

                    {/* Content box */}
                    <div className="bg-gray-50 rounded-xl p-4">
                        <h6 className="text-lg font-semibold text-gray-700">
                            Select the filters
                        </h6>
                    </div>
                    <form className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Type</label>
                            <select value={type} id="type" className="w-full border rounded px-3 py-2" onChange={e => setType(e.target.value)}>
                                <option value="income">Income</option>
                                <option value="expense">Expense</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="startdate" className="block text-sm font-medium mb-1">Start Date</label>
                            <input value={startDate} id="startdate" type="date" className="w-full border rounded px-3 py-2" onChange={e => setStartDate(e.target.value)} />
                        </div>
                        <div>
                            <label htmlFor="enddate" className="block text-sm font-medium mb-1">End Date</label>
                            <input value={endDate} id="enddate" type="date" className="w-full border rounded px-3 py-2" onChange={e => setEndDate(e.target.value)} />
                        </div>
                        <div>
                            <label htmlFor="sortfield" className="block text-sm font-medium mb-1">Sort Field</label>
                            <select value={sortField} id="sortfield" className="w-full border rounded px-3 py-2" onChange={e => setSortField(e.target.value)} >
                                <option value="date">Date</option>
                                <option value="amount">Amount</option>
                                <option value="category">Category</option>
                            </select>
                        </div>
                        <div>
                            <label  htmlFor= "sortorder" className="block text-sm font-medium mb-1">Sort Order</label>
                            <select value={sortOrder} id="sortorder" className="w-full border rounded px-3 py-2" onChange={e => setSortOrder(e.target.value)} >
                                <option value="asc">Ascending</option>
                                <option value="desc">Descending</option>
                            </select>
                        </div>
                        <div className="sm:col-span-1 md:col-span-1 flex items-end">
                            <div className="w-full">
                                <label htmlFor="keyword" className="block text-sm font-medium mb-1">Search</label>
                                <input value={keyword} id="keyword" type="text" placeholder="Search..." className="w-full border rounded px-3 py-2" onChange={e => setKeyword(e.target.value)} />
                            </div>
                            <button onClick={handleSearch} className="ml-2 mb-1 p-2 bg-green-800 hover:bg-green-800 text-white rounded flex items-center justify-center cursor-pointer">
                                <Search size={20} />
                            </button>
                        </div>
                    </form>

                </div>
                {/* <div className="card p-4"> */}
                <div className="bg-white rounded-2xl p-6 shadow-sm mt-6">
                     <div className="flex items-center justify-between mb-4">
                        <h5 className="text-lg font-semibold text-gray-800">
                          Transactions
                        </h5>
                    </div>
                    {/* Divider line (same as Category) */}
                    <hr className="border-gray-200 mb-6" />

                    {/* Content box */}

                    {/* <div className="bg-gray-50 rounded-xl p-4 min-h-20 flex items-center"> */}
                        <div className="bg-gray-50 rounded-xl p-4">
                         
                      
                    {transactions.length === 0 && !loading? (
                        <p className="text-gray-500">Select the filters and click apply to filter the transactions</p>
                    ) : ""}
                    {loading ? (
                        <p className="text-gray-500">Loading Transactions</p>
                    ) : ("")}
                    {transactions.map((transactions) => (
                        <TransactionInfoCard 
                        key={transactions.id}
                        title={transactions.name}
                        icon={transactions.icon}
                        date={moment(transactions.date).format('Do MMM YYYY')}
                        amount={transactions.amount}
                        type={type}
                        hideDeleteBtn
                        />
                    ))}
                    </div>
                </div>
            </div>
        </Dashboard>
    );
};

export default Filter;
