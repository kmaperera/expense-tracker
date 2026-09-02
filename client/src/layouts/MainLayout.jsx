import {
    Outlet
} from "react-router-dom";

import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";


function MainLayout() {

    return (
        <div className="app-layout">

            <Sidebar />

            <div className="app-main">

                <TopNavbar />

                <main className="app-content">

                    <div className="page-container">

                        <Outlet />

                    </div>

                </main>

            </div>

        </div>
    );

}

export default MainLayout;