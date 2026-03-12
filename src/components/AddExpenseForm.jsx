import { useEffect, useState } from "react";
import EmojiPickerPopup from "./EmojiPickerPopup";
import Input from "./Input";
import { LoaderCircle } from "lucide-react";

const AddExpenseForm = ({ onAddExpense, categories }) => {
    const [expense, setExpense] = useState({
        name: "",
        amount: "",
        date: "",
        icon: "",
        categoryId: "",
    });

    const [loading, setLoading] = useState(false);

    const categoryOptions = categories.map((c) => ({
        value: c.id,
        label: c.name,
    }));

    const handleChange = (key, value) => {
        setExpense({ ...expense, [key]: value });
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            await onAddExpense(expense);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (categories.length && !expense.categoryId) {
            setExpense((p) => ({ ...p, categoryId: categories[0].id }));
        }
    }, [categories]);

    return (
        <div>
            <EmojiPickerPopup
                icon={expense.icon}
                onSelect={(icon) => handleChange("icon", icon)}
            />

            <Input
                label="Expense Name"
                value={expense.name}
                onChange={({ target }) =>
                    handleChange("name", target.value)
                }
            />

            <Input
                label="Category"
                isSelect
                options={categoryOptions}
                value={expense.categoryId}
                onChange={({ target }) =>
                    handleChange("categoryId", target.value)
                }
            />

            <Input
                label="Amount"
                type="number"
                value={expense.amount}
                onChange={({ target }) =>
                    handleChange("amount", target.value)
                }
            />

            <Input
                label="Date"
                type="date"
                value={expense.date}
                onChange={({ target }) =>
                    handleChange("date", target.value)
                }
            />

            <div className="flex justify-end mt-6">
                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="add-btn add-btn-fill"
                >
                    {loading ? (
                        <>
                            <LoaderCircle className="w-4 h-4 animate-spin" />
                            Adding...
                        </>
                    ) : (
                        "Add Expense"
                    )}
                </button>
            </div>
        </div>
    );
};

export default AddExpenseForm;
