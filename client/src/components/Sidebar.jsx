import {
    NavLink
} from "react-router-dom";

import {
    Offcanvas
} from "react-bootstrap";


function SidebarContent({
    onNavigate
}) {

    return (
        <div className="sidebar-content">

            <div className="sidebar-brand">
                Expense Tracker
            </div>


            <nav className="sidebar-nav">

                <NavLink
                    to="/dashboard"
                    className="sidebar-link"
                    onClick={onNavigate}
                >
                    Dashboard
                </NavLink>


                <NavLink
                    to="/transactions"
                    className="sidebar-link"
                    onClick={onNavigate}
                >
                    Transactions
                </NavLink>


                <NavLink
                    to="/categories"
                    className="sidebar-link"
                    onClick={onNavigate}
                >
                    Categories
                </NavLink>


                <NavLink
                    to="/reports"
                    className="sidebar-link"
                    onClick={onNavigate}
                >
                    Reports
                </NavLink>


                <NavLink
                    to="/budgets"
                    className="sidebar-link"
                    onClick={onNavigate}
                >
                    Budgets
                </NavLink>


                <NavLink
                    to="/goals"
                    className="sidebar-link"
                    onClick={onNavigate}
                >
                    Financial Goals
                </NavLink>


                <NavLink
                    to="/recurring-transactions"
                    className="sidebar-link"
                    onClick={onNavigate}
                >
                    Recurring Transactions
                </NavLink>


                <NavLink
                    to="/profile"
                    className="sidebar-link"
                    onClick={onNavigate}
                >
                    Profile
                </NavLink>

            </nav>

        </div>
    );

}


function Sidebar({
    show,
    onHide
}) {

    return (
        <>

            <aside className="app-sidebar d-none d-lg-block">

                <SidebarContent />

            </aside>


            <Offcanvas
                show={show}
                onHide={onHide}
                placement="start"
                className="mobile-sidebar"
            >

                <Offcanvas.Header closeButton>

                    <Offcanvas.Title>
                        Expense Tracker
                    </Offcanvas.Title>

                </Offcanvas.Header>


                <Offcanvas.Body>

                    <SidebarContent
                        onNavigate={onHide}
                    />

                </Offcanvas.Body>

            </Offcanvas>

        </>
    );

}

export default Sidebar;