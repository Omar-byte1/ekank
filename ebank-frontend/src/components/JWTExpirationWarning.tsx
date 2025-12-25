import { useEffect, useState } from "react";

interface JWTExpirationWarningProps {
  onRefreshToken: () => void;
  expirationTime: number; // Timestamp in milliseconds
}

export const JWTExpirationWarning = ({ expirationTime, onRefreshToken }: JWTExpirationWarningProps) => {
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    const now = Date.now();
    if (expirationTime <= now) {
      setShowWarning(true);
      return;
    }
    const timeoutId = setTimeout(() => {
      setShowWarning(true);
    }, expirationTime - now - 60000); // 1 min before expire
    return () => clearTimeout(timeoutId);
  }, [expirationTime]);

  const handleRefresh = () => {
    setShowWarning(false);
    onRefreshToken();
  };

  if (!showWarning) return null;

  return (
    <div className="fixed bottom-4 right-4 p-4 bg-yellow-200 border border-yellow-500 rounded shadow-md z-50">
      <p className="mb-2 text-yellow-800">Your session will expire in less than a minute.</p>
      <button
        onClick={handleRefresh}
        className="px-3 py-1 bg-yellow-600 text-white rounded hover:bg-yellow-700 transition"
      >
        Refresh Session
      </button>
    </div>
  );
};
