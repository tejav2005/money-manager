// import Dashboard from "../components/Dashboard";
// import { useUser } from "../hooks/useUser";

// const Expense = () => {
//     useUser();
//     return (
//         <Dashboard activeMenu= "Expense">
//                 This is Expense Page
//         </Dashboard>
//     )
// }   

// export default Expense;

import { useEffect, useState } from "react";
import Dashboard from "../components/Dashboard";
import { useUser } from "../hooks/useUser";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPOINTS } from "../util/apiEndpoints";
import toast from "react-hot-toast";
import Modal from "../components/Modal";
import DeleteAlert from "../components/DeleteAlert";
import ExpenseOverview from "../components/ExpenseOverview";
import ExpenseList from "../components/ExpenseList";
import AddExpenseForm from "../components/AddExpenseForm";

const Expense = () => {
    useUser();

    const [expenseData, setExpenseData] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);

    const [openAddExpenseModal, setOpenAddExpenseModal] = useState(false);
    const [openDeleteAlert, setOpenDeleteAlert] = useState({
        show: false,
        data: null,
    });

    // Fetch expenses
    const fetchExpenses = async () => {
        if (loading) return;
        setLoading(true);
        try {
            const res = await axiosConfig.get(API_ENDPOINTS.GET_ALL_EXPENSES);
            setExpenseData(res.data);
        } catch (e) {
            toast.error("Failed to fetch expenses");
        } finally {
            setLoading(false);
        }
    };

    // Fetch expense categories
    const fetchExpenseCategories = async () => {
        try {
            const res = await axiosConfig.get(
                API_ENDPOINTS.CATEGORY_BY_TYPE("expense")
            );
            setCategories(res.data);
        } catch (e) {
            toast.error("Failed to fetch categories");
        }
    };

    // Add expense
    const handleAddExpense = async (expense) => {
        const { name, amount, date, icon, categoryId } = expense;

        if (!name.trim()) return toast.error("Enter expense name");
        if (!amount || Number(amount) <= 0)
            return toast.error("Amount must be greater than 0");
        if (!date) return toast.error("Select date");
        if (!categoryId) return toast.error("Select category");

        try {
            await axiosConfig.post(API_ENDPOINTS.ADD_EXPENSE, {
                name,
                amount: Number(amount),
                date,
                icon,
                categoryId,
            });
            toast.success("Expense added");
            setOpenAddExpenseModal(false);
            fetchExpenses();
        } catch (e) {
            toast.error("Failed to add expense");
        }
    };

    // Delete expense
    const deleteExpense = async (id) => {
        try {
            await axiosConfig.delete(API_ENDPOINTS.DELETE_EXPENSE(id));
            toast.success("Expense deleted");
            setOpenDeleteAlert({ show: false, data: null });
            fetchExpenses();
        } catch (e) {
            toast.error("Failed to delete expense");
        }
    };

    // Download excel
    const downloadExpenses = async () => {
        const res = await axiosConfig.get(
            API_ENDPOINTS.EXPENSE_EXCEL_DOWNLOAD,
            { responseType: "blob" }
        );
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "expenses.xlsx");
        document.body.appendChild(link);
        link.click();
        link.remove();
    };

    // Email excel
    const emailExpenses = async () => {
        await axiosConfig.get(API_ENDPOINTS.EMAIL_EXPENSE);
        toast.success("Expense report emailed");
    };

    useEffect(() => {
        fetchExpenses();
        fetchExpenseCategories();
    }, []);

    return (
        <Dashboard activeMenu="Expense">
            <div className="grid gap-6 my-5">

                <ExpenseOverview
                    transactions={expenseData}
                    onAddExpense={() => setOpenAddExpenseModal(true)}
                />

                <ExpenseList
                    transactions={expenseData}
                    onDelete={(id) =>
                        setOpenDeleteAlert({ show: true, data: id })
                    }
                    onDownload={downloadExpenses}
                    onEmail={emailExpenses}
                />

                <Modal
                    isOpen={openAddExpenseModal}
                    onClose={() => setOpenAddExpenseModal(false)}
                    title="Add Expense"
                >
                    <AddExpenseForm
                        onAddExpense={handleAddExpense}
                        categories={categories}
                    />
                </Modal>

                <Modal
                    isOpen={openDeleteAlert.show}
                    onClose={() =>
                        setOpenDeleteAlert({ show: false, data: null })
                    }
                    title="Delete Expense"
                >
                    <DeleteAlert
                        content="Are you sure you want to delete this expense?"
                        onDelete={() => deleteExpense(openDeleteAlert.data)}
                    />
                </Modal>
            </div>
        </Dashboard>
    );
};

export default Expense;
