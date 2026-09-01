import {
    Routes,
    Route
} from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import ProtectedRoute from "./ProtectedRoute";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Dashboard from "../pages/Dashboard";
import NotFound from "../pages/NotFound";
import Transactions from "../pages/transactions/Transactions";
import Categories from "../pages/categories/Categories";
import Reports from "../pages/reports/Reports";
import Budgets from "../pages/budgets/Budgets";
import Goals from "../pages/goals/Goals";
import RecurringTransactions from "../pages/recurring/RecurringTransactions";
import Profile from "../pages/profile/Profile";


function AppRoutes() {

    return (
        <Routes>

            {/* Public Routes */}

            <Route element={<AuthLayout />}>

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

            </Route>


            {/* Protected Routes */}

            <Route element={<ProtectedRoute />}>

                <Route element={<MainLayout />}>

                    <Route
                        path="/"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/transactions"
                        element={<Transactions />}
                    />

                    <Route
                        path="/categories"
                        element={<Categories />}
                    />

                    <Route
                        path="/reports"
                        element={<Reports />}
                    />

                    <Route
                        path="/budgets"
                        element={
                            <Budgets />
                        }
                    />

                    <Route
                        path="/goals"
                        element={
                            <Goals />
                        }
                    />

                    <Route
                        path="/recurring-transactions"
                        element={
                            <RecurringTransactions />
                        }
                    />

                    <Route
                        path="/profile"
                        element={
                            <Profile />
                        }
                    />

                </Route>

            </Route>


            {/* 404 */}

            <Route
                path="*"
                element={<NotFound />}
            />

        </Routes>
    );

}

export default AppRoutes;