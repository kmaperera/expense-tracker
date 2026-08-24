import {
    Outlet
} from "react-router-dom";

import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";


function MainLayout() {

    return (
        <div
            className="
                d-flex
                min-vh-100
                bg-light
            "
        >

            <div
                style={{
                    width: "240px",
                    flexShrink: 0
                }}
            >
                <Sidebar />
            </div>


            <div
                className="
                    flex-grow-1
                    d-flex
                    flex-column
                "
            >

                <TopNavbar />


                <main
                    className="
                        flex-grow-1
                        p-4
                    "
                >
                    <Outlet />
                </main>

            </div>

        </div>
    );

}

export default MainLayout;