import InteractionForm from "../Components/InteractionForm";
import AIAssistant from "../Components/AIAssistant";

function LogInteraction() {
  return (
    <div className="p-6">

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Log HCP Interaction
        </h1>

        <p className="text-gray-500 mt-2">
          Record interactions using a structured form or the AI assistant.
        </p>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-5 gap-6">

        {/* Left Side - Form */}
        <div className="col-span-3">
          <InteractionForm />
        </div>

        {/* Right Side - AI Assistant */}
        <div className="col-span-2">
          <AIAssistant />
        </div>

      </div>

    </div>
  );
}

export default LogInteraction;

