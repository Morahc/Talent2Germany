import { AlertTriangle } from "lucide-react";

export default function ErrorComponent() {
  return (
    <div className="h-full container flex justify-center items-center">
      <div className="text-center border border-black rounded-md shadow-b p-4 flex flex-col gap-4 items-center">
        <AlertTriangle size={48} />
        <h2 className="text-xl font-semibold">Opps - Seems somethng went wrong</h2>
        <p>
          Make sure the json-server is running properly by running{" "}
          <code className="bg-primary text-white rounded px-2">npm run server</code> on your terminal.
        </p>
      </div>
    </div>
  );
}
