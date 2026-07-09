import { useSelector, useDispatch } from "react-redux";
import { setFormData } from "../redux/interactionSlice";
import api from "../services/api";

function InteractionForm() {

  const dispatch = useDispatch();

  const formData = useSelector(
    (state) => state.interaction.formData
  );

  const handleChange = (e) => {
    dispatch(
      setFormData({
        [e.target.name]: e.target.value,
      })
    );
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    await api.post("/interaction/save", {
      doctor: formData.hcpName,
      hospital: formData.hospital,
      speciality: formData.speciality,
      products: formData.products,
      discussion: formData.discussion,
      follow_up: formData.followUp,
      next_visit: formData.nextVisit,
    });

    alert("Interaction Saved Successfully");

  } catch (error) {

    console.error(error);

    alert("Failed to Save Interaction");

  }
};

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Interaction Details
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* HCP Name */}
        <div>
          <label className="block mb-2 font-medium">
            HCP Name
          </label>

          <input
            type="text"
            name="hcpName"
            value={formData.hcpName}
            onChange={handleChange}
            placeholder="Dr. John Smith"
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        {/* Hospital */}
        <div>
          <label className="block mb-2 font-medium">
            Hospital
          </label>

          <input
            type="text"
            name="hospital"
            value={formData.hospital}
            onChange={handleChange}
            placeholder="Apollo Hospital"
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        {/* Speciality */}
        <div>
          <label className="block mb-2 font-medium">
            Speciality
          </label>

          <input
            type="text"
            name="speciality"
            value={formData.speciality}
            onChange={handleChange}
            placeholder="Cardiology"
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        {/* Interaction Type */}
        <div>
          <label className="block mb-2 font-medium">
            Interaction Type
          </label>

          <select
            name="interactionType"
            value={formData.interactionType}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
          >
            <option value="">Select</option>
            <option value="Face to Face">Face to Face</option>
            <option value="Video Call">Video Call</option>
            <option value="Phone Call">Phone Call</option>
            <option value="Email">Email</option>
          </select>
        </div>

        {/* Visit Date & Time */}
        <div className="grid grid-cols-2 gap-4">

          <div>
            <label className="block mb-2 font-medium">
              Visit Date
            </label>

            <input
              type="date"
              name="visitDate"
              value={formData.visitDate}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Visit Time
            </label>

            <input
              type="time"
              name="visitTime"
              value={formData.visitTime}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

        </div>

        {/* Products */}
        <div>
          <label className="block mb-2 font-medium">
            Products Discussed
          </label>

          <input
            type="text"
            name="products"
            value={formData.products}
            onChange={handleChange}
            placeholder="Medicine A, Medicine B"
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        {/* Discussion */}
        <div>
          <label className="block mb-2 font-medium">
            Discussion Summary
          </label>

          <textarea
            rows="5"
            name="discussion"
            value={formData.discussion}
            onChange={handleChange}
            placeholder="Describe the discussion..."
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        {/* Follow-up */}
        <div>
          <label className="block mb-2 font-medium">
            Follow-up Required
          </label>

          <input
            type="text"
            name="followUp"
            value={formData.followUp}
            onChange={handleChange}
            placeholder="Clinical data, Samples..."
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        {/* Next Visit */}
        <div>
          <label className="block mb-2 font-medium">
            Next Visit
          </label>

          <input
            type="date"
            name="nextVisit"
            value={formData.nextVisit}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3"
          />
        </div>

        {/* Save Button */}
        <div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Save Interaction
          </button>
        </div>

      </form>

    </div>
  );
}

export default InteractionForm;