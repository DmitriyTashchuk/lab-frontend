"use client";
import { useState } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine,
} from "recharts";
import { useSensorData } from "@/lib/useSensorData";
import { useAlerts } from "@/lib/useAlerts";
import AlertsList from "@/components/AlertsList";
function formatTime(timestamp: string): string {
    return new Date(timestamp).toLocaleTimeString("uk-UA");
}

function Notice({ text }: { text: string }) {
    return (
        <div className="h-64 flex items-center justify-center text-center text-choco-600">
            {text}
        </div>
    );
}

export default function DashboardTemp() {
    const { records, loading, error } = useSensorData("temp-sensors");
    const alerts = useAlerts("temp-sensors/alerts");
    const [minLimit, setMinLimit] = useState<number>(2);
    const [maxLimit, setMaxLimit] = useState<number>(8);

    const readings = records.map((r) => ({
        id: r.id,
        time: formatTime(r.timestamp),
        value: r.value,
    }));
    const timeById: Record<string, string> = {};
    readings.forEach((r) => {
        timeById[r.id] = r.time;
    });

    const last = readings[readings.length - 1];
    const invalidLimits = minLimit >= maxLimit;

    let statusText = "Очікування даних...";
    let statusStyle = "bg-choco-100 text-choco-700";
    if (last) {
        if (last.value > maxLimit) {
            statusText = "Відхилення: температура вище норми";
            statusStyle = "bg-alarm/15 text-alarm";
        } else if (last.value < minLimit) {
            statusText = "Відхилення: температура нижче норми";
            statusStyle = "bg-alarm/15 text-alarm";
        } else {
            statusText = "Норма";
            statusStyle = "bg-ok/15 text-ok";
        }
    }

    const values = readings.map((r) => r.value);
    const yMin = Math.floor(Math.min(minLimit, ...values) - 1);
    const yMax = Math.ceil(Math.max(maxLimit, ...values) + 1);

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <h1 className="text-2xl font-semibold text-choco-800 mb-6">
                Температура в камері
            </h1>

            <AlertsList alerts={alerts} />

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 bg-paper border border-line p-6 rounded-2xl shadow-sm">
                    <h2 className="text-lg font-medium text-choco-700 mb-4">
                        Камера 1 · датчик температури
                    </h2>
                    {loading ? (
                        <Notice text="Завантаження даних..." />
                    ) : readings.length === 0 ? (
                        <Notice
                            text={
                                error
                                    ? "Не вдалося отримати дані з сервера. Якщо сервер щойно запускався, спробуйте за хвилину."
                                    : "Даних поки немає. Очікуємо показники від давача."
                            }
                        />
                    ) : (
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={readings}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e6dacb" />
                                    <XAxis
                                        dataKey="id"
                                        tickFormatter={(id: string) => timeById[id] ?? ""}
                                        interval="preserveStartEnd"
                                        minTickGap={30}
                                    />
                                    <YAxis domain={[yMin, yMax]} unit=" °C" width={70} />
                                    <Tooltip
                                        labelFormatter={(id) => timeById[String(id)] ?? ""}
                                        formatter={(value) => [
                                            `${Number(value).toFixed(1)} °C`,
                                            "Температура",
                                        ]}
                                    />
                                    <ReferenceLine y={minLimit} stroke="#b23a2b" strokeDasharray="5 5" />
                                    <ReferenceLine y={maxLimit} stroke="#b23a2b" strokeDasharray="5 5" />
                                    <Line
                                        type="monotone"
                                        dataKey="value"
                                        stroke="#744d31"
                                        strokeWidth={2}
                                        dot={true}
                                        activeDot={{ r: 6 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                    <p className="text-sm text-choco-600 mt-3">
                        Червоні пунктирні лінії – задані пороги температури.
                        {error && readings.length > 0 && (
                            <span className="text-alarm">
                                {" "}
                                Не вдалося оновити дані, показано останні отримані значення.
                            </span>
                        )}
                    </p>
                </div>

                <div className="space-y-6">
                    <div className="bg-paper border border-line p-6 rounded-2xl shadow-sm">
                        <h2 className="text-lg font-medium text-choco-700 mb-3">
                            Поточний стан
                        </h2>
                        <p className="text-4xl font-bold mb-3">
                            {last ? `${last.value.toFixed(1)} °C` : "—"}
                        </p>
                        <div className={`rounded-lg px-4 py-2 font-medium ${statusStyle}`}>
                            {statusText}
                        </div>
                    </div>

                    <div className="bg-paper border border-line p-6 rounded-2xl shadow-sm">
                        <h2 className="text-lg font-medium text-choco-700 mb-3">
                            Пороги температури
                        </h2>
                        <div className="space-y-3">
                            <div>
                                <label
                                    htmlFor="min"
                                    className="block text-choco-700 font-medium mb-1"
                                >
                                    Мінімум, °C
                                </label>
                                <input
                                    id="min"
                                    type="number"
                                    step="0.5"
                                    value={minLimit}
                                    onChange={(e) => setMinLimit(Number(e.target.value))}
                                    className="w-full px-4 py-2 border rounded-lg border-line bg-cream focus:outline-none focus:ring-2 focus:ring-choco-400"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="max"
                                    className="block text-choco-700 font-medium mb-1"
                                >
                                    Максимум, °C
                                </label>
                                <input
                                    id="max"
                                    type="number"
                                    step="0.5"
                                    value={maxLimit}
                                    onChange={(e) => setMaxLimit(Number(e.target.value))}
                                    className="w-full px-4 py-2 border rounded-lg border-line bg-cream focus:outline-none focus:ring-2 focus:ring-choco-400"
                                />
                            </div>
                            {invalidLimits && (
                                <p className="text-sm text-alarm">
                                    Мінімальний поріг має бути меншим за максимальний.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}