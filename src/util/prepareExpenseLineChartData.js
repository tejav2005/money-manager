// import moment from "moment";

// export const prepareExpenseLineChartData = (transactions = []) => {
//     const map = {};

//     transactions.forEach((t) => {
//         const date = moment(t.date).format("YYYY-MM-DD");
//         if (!map[date]) {
//             map[date] = {
//                 date,
//                 totalAmount: 0,
//             };
//         }
//         map[date].totalAmount += Number(t.amount);
//     });

//     return Object.values(map).sort(
//         (a, b) => new Date(a.date) - new Date(b.date)
//     );
// };
import moment from "moment";

export const prepareExpenseLineChartData = (transactions = []) => {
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

    return Object.values(map).sort(
        (a, b) => new Date(a.date) - new Date(b.date)
    );
};
