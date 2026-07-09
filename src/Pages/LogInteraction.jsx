import { useState } from "react";
import { FaWpforms, FaRobot, FaPaperPlane } from "react-icons/fa";

function LogInteraction() {
  const [activeTab, setActiveTab] = useState("form");
  const [message, setMessage] = useState("");

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Log HCP Interaction
        </h1>

        <p className="text-gray-500 mt-1">
          Record healthcare professional interactions using a structured form
          or an AI-powered conversation.
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow">

        <div className="flex border-b">

          <button
            onClick={() => setActiveTab("form")}
            className={`flex-1 py-4 font-semibold flex justify-center items-center gap-2 transition ${
              activeTab === "form"
                ? "text-blue-600 border-b-4 border-blue-600 bg-blue-50"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <FaWpforms />
            Structured Form
          </button>

          <button
            onClick={() => setActiveTab("chat")}
            className={`flex-1 py-4 font-semibold flex justify-center items-center gap-2 transition ${
              activeTab === "chat"
                ? "text-blue-600 border-b-4 border-blue-600 bg-blue-50"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <FaRobot />
            AI Chat
          </button>

        </div>

        <div className="p-6">

          {/* FORM TAB */}
          {activeTab === "form" && (

            <form className="grid grid-cols-2 gap-6">

              <div>
                <label className="block mb-2 font-medium">
                  Doctor Name
                </label>

                <input
                  className="w-full border rounded-lg px-4 py-3"
                  placeholder="Enter doctor name"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Hospital
                </label>

                <input
                  className="w-full border rounded-lg px-4 py-3"
                  placeholder="Enter hospital"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Speciality
                </label>

                <input
                  className="w-full border rounded-lg px-4 py-3"
                  placeholder="Cardiology"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">
                  Visit Date
                </label>

                <input
                  type="date"
                  className="w-full border rounded-lg px-4 py-3"
                />
              </div>

              <div className="col-span-2">

                <label className="block mb-2 font-medium">
                  Products Discussed
                </label>

                <input
                  className="w-full border rounded-lg px-4 py-3"
                  placeholder="Medicine names"
                />

              </div>

              <div className="col-span-2">

                <label className="block mb-2 font-medium">
                  Discussion Summary
                </label>

                <textarea
                  rows="5"
                  className="w-full border rounded-lg px-4 py-3"
                  placeholder="Describe the interaction..."
                />

              </div>

              <div>

                <label className="block mb-2 font-medium">
                  Follow-up Required
                </label>

                <input
                  className="w-full border rounded-lg px-4 py-3"
                  placeholder="Clinical data, Samples..."
                />

              </div>

              <div>

                <label className="block mb-2 font-medium">
                  Next Visit
                </label>

                <input
                  type="date"
                  className="w-full border rounded-lg px-4 py-3"
                />

              </div>

              <div className="col-span-2">

                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold"
                >
                  Save Interaction
                </button>

              </div>

            </form>

          )}

          {/* CHAT TAB */}

          {activeTab === "chat" && (

            <div className="flex flex-col h-[600px]">

              {/* Chat Area */}

              <div className="flex-1 overflow-y-auto bg-gray-50 rounded-lg p-5 space-y-4">

                <div className="bg-blue-600 text-white p-4 rounded-xl w-fit max-w-md">

                  Hello 👋

                  <br />

                  Tell me about today's interaction with the Healthcare
                  Professional.

                </div>

                <div className="bg-white shadow p-4 rounded-xl ml-auto w-fit max-w-md">

                  I met Dr. Kumar today at Apollo Hospital.

                  We discussed our new oncology medicine.

                  He requested efficacy reports.

                  I'll revisit next Monday.

                </div>

                <div className="bg-blue-600 text-white p-4 rounded-xl w-fit max-w-md">

                  Great!

                  <br /><br />

                  ✅ Doctor : Dr. Kumar

                  <br />

                  ✅ Hospital : Apollo Hospital

                  <br />

                  ✅ Product : Oncology Medicine

                  <br />

                  ✅ Follow-up : Share efficacy report

                  <br />

                  ✅ Next Visit : Monday

                  <br /><br />

                  Would you like to save this interaction?

                </div>

              </div>

              {/* Input */}

              <div className="flex gap-3 mt-4">

                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your interaction..."
                  className="flex-1 border rounded-lg px-4 py-3"
                />

                <button
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg"
                >
                  <FaPaperPlane />
                </button>

              </div>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default LogInteraction;