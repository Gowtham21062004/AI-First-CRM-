import { Link } from "react-router-dom";
import {
    FaHome,
    FaClipboardList,
    FaHistory,
    FaCog
} from "react-icons/fa";

function Sidebar() {

    return (

        <aside className="w-64 bg-blue-700 text-white">

            <div className="text-center py-8">

                <h2 className="text-3xl font-bold">
                    HCP CRM
                </h2>

            </div>

            <nav className="flex flex-col">

                <Link
                    className="px-6 py-4 hover:bg-blue-800 flex gap-3 items-center"
                    to="/"
                >

                    <FaHome />

                    Dashboard

                </Link>

                <Link
                    className="px-6 py-4 hover:bg-blue-800 flex gap-3 items-center"
                    to="/interaction"
                >

                    <FaClipboardList />

                    Log Interaction

                </Link>

                <Link
                    className="px-6 py-4 hover:bg-blue-800 flex gap-3 items-center"
                    to="/history"
                >

                    <FaHistory />

                    History

                </Link>

                <Link
                    className="px-6 py-4 hover:bg-blue-800 flex gap-3 items-center"
                    to="/settings"
                >

                    <FaCog />

                    Settings

                </Link>

            </nav>

        </aside>

    );

}

export default Sidebar;