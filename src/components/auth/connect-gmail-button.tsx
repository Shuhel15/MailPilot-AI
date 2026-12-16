
"use client";

import { useRouter } from "next/navigation";

export default function ConnectGmailButton() {
  const router = useRouter();

  const handleConnect = () => {
    router.push("/api/google/connect");
  };

  return (
    <button
      onClick={handleConnect}
      className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
    >
      Connect Gmail
    </button>
  );
}
