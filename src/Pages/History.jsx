import { useEffect, useState } from "react";
import api from "../services/api";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const response = await api.get("/interaction/history");

      console.log(response.data);

      setHistory(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        Interaction History
      </h1>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-blue-600 text-white">

            <tr>

              <th className="p-4">Doctor</th>
              <th className="p-4">Hospital</th>
              <th className="p-4">Speciality</th>
              <th className="p-4">Products</th>
              <th className="p-4">Follow Up</th>
              <th className="p-4">Next Visit</th>

            </tr>

          </thead>

          <tbody>

            {history.map((item) => (

              <tr
                key={item.id}
                className="border-b hover:bg-gray-100"
              >

                <td className="p-4">{item.doctor}</td>
                <td className="p-4">{item.hospital}</td>
                <td className="p-4">{item.speciality}</td>
                <td className="p-4">{item.products}</td>
                <td className="p-4">{item.follow_up}</td>
                <td className="p-4">{item.next_visit}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default History;