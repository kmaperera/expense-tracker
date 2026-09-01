import {
    NavLink
} from "react-router-dom";


function Sidebar() {

    const linkClass = ({
        isActive
    }) => {

        return `
            d-block
            text-decoration-none
            rounded
            px-3
            py-2
            mb-1
            ${
                isActive
                    ? "bg-primary text-white"
                    : "text-dark"
            }
        `;

    };


    return (
        <aside
            className="
                bg-white
                border-end
                min-vh-100
                p-3
            "
        >

            <div className="mb-4">

                <h4
                    className="
                        fw-bold
                        mb-0
                    "
                >
                    Expense Tracker
                </h4>

            </div>


            <nav>

                <NavLink
                    to="/dashboard"
                    className={linkClass}
                >
                    Dashboard
                </NavLink>


                <NavLink
                    to="/transactions"
                    className={linkClass}
                >
                    Transactions
                </NavLink>


                <NavLink
                    to="/categories"
                    className={linkClass}
                >
                    Categories
                </NavLink>


                <NavLink
                    to="/reports"
                    className={linkClass}
                >
                    Reports
                </NavLink>


                <NavLink
                    to="/budgets"
                    className={linkClass}
                >
                    Budgets
                </NavLink>


                <NavLink
                    to="/goals"
                    className={linkClass}
                >
                    Financial Goals
                </NavLink>


                <NavLink
                    to="/recurring-transactions"
                    className={linkClass}
                >
                    Recurring Transactions
                </NavLink>

                <NavLink
                    to="/profile"
                    className={
                        linkClass
                    }
                >
                    Profile & Settings
                </NavLink>

            </nav>

        </aside>
    );

}

export default Sidebar;