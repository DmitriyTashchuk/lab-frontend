import type { SensorAlert } from "@/lib/useAlerts";

export default function AlertsList({ alerts }: { alerts: SensorAlert[] }) {
    if (alerts.length === 0) return null;

    return (
        <div className="space-y-2 mb-6">
            {alerts.map((alert, index) => (
                <div
                    key={index}
                    className={
                        alert.severity === "critical"
                            ? "bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded shadow-md"
                            : "bg-amber-100 border-l-4 border-amber-500 text-amber-800 p-4 rounded shadow-md"
                    }
                    role="alert"
                >
                    <p className="font-bold">⚠️ {alert.message}</p>
                    <p className="text-sm">
                        Давач: {alert.sensorName} | Час:{" "}
                        {new Date(alert.timestamp).toLocaleTimeString("uk-UA")}
                    </p>
                </div>
            ))}
        </div>
    );
}