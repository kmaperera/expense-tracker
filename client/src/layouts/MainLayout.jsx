import {
    useState
} from "react";

import {
    Outlet
} from "react-router-dom";

import Sidebar
    from "../components/Sidebar";

import TopNavbar
    from "../components/TopNavbar";


function MainLayout() {

    const [
        showSidebar,
        setShowSidebar
    ] = useState(false);


    const handleOpenSidebar = () => {

        setShowSidebar(true);

    };


    const handleCloseSidebar = () => {

        setShowSidebar(false);

    };


    return (
        <div className="app-layout">

            <Sidebar
                show={showSidebar}
                onHide={handleCloseSidebar}
            />

            <div className="app-main">

                <TopNavbar
                    onMenuClick={
                        handleOpenSidebar
                    }
                />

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