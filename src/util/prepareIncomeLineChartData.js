import moment from "moment";

export const prepareIncomeLineChartData = (transactions = []) => {
    if (!Array.isArray(transactions)) return [];

    const map = {};

    transactions.forEach((item) => {
        if (!item?.date || !item?.amount) return;

        const dateKey = moment(item.date).format("YYYY-MM-DD");

        if (!map[dateKey]) {
            map[dateKey] = {
                date: dateKey,
                totalAmount: 0,
                items: [],
                month: moment(item.date).format("Do MMM"),
            };
        }

        map[dateKey].totalAmount += Number(item.amount);
        map[dateKey].items.push(item);
    });

    // Convert object → array & sort by date
    return Object.values(map).sort(
        (a, b) => new Date(a.date) - new Date(b.date)
    );
};


