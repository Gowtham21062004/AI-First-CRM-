import { FaBell } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";

function Navbar() {

  return (

    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">

      <div>

        <h1 className="text-2xl font-bold text-blue-600">
          AI First CRM
        </h1>

        <p className="text-gray-500 text-sm">
          Healthcare Professional Module
        </p>

      </div>

      <div className="flex items-center gap-6">

        <FaBell
          className="text-gray-600 text-xl cursor-pointer"
        />

        <div className="flex items-center gap-2">

          <FaUserCircle
            className="text-4xl text-blue-600"
          />

          <div>

            <h3 className="font-semibold">
              Field Representative
            </h3>

            <p className="text-sm text-gray-500">
              Online
            </p>

          </div>

        </div>

      </div>

    </header>

  );
}

export default Navbar;