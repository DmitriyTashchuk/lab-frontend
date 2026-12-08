"use client";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceArea,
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

export default function DashboardDoor() {
    // value: 0 – двері зачинено (норма), 1 – двері відчинено
    const { records, loading, error } = useSensorData("door-sensors");
    const alerts = useAlerts("door-sensors/alerts");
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
    const isOpen = last?.value === 1;

    // Проміжки часу, коли двері були відчинені (для виділення на графіку)
    const openAreas: { x1: string; x2: string }[] = [];
    for (let i = 0; i < readings.length; i++) {
        if (readings[i].value === 1) {
            let j = i;
            while (j < readings.length && readings[j].value === 1) j++;
            openAreas.push({
                x1: readings[i].id,
                x2: readings[Math.min(j, readings.length - 1)].id,
            });
            i = j;
        }
    }

    const openCount = readings.filter(
        (r, i) => r.value === 1 && (i === 0 || readings[i - 1].value === 0)
    ).length;

    let statusText = "Очікування даних...";
    let statusStyle = "bg-choco-100 text-choco-700";
    if (last) {
        if (isOpen) {
            statusText = "Двері відчинено";
            statusStyle = "bg-alarm/15 text-alarm";
        } else {
            statusText = "Двері зачинено – норма";
            statusStyle = "bg-ok/15 text-ok";
        }
    }

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <h1 className="text-2xl font-semibold text-choco-800 mb-6">
                Стан дверей
            </h1>

            <AlertsList alerts={alerts} />

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 bg-paper border border-line p-6 rounded-2xl shadow-sm">
                    <h2 className="text-lg font-medium text-choco-700 mb-4">
                        Камера 1 · датчик дверей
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
                                    <YAxis
                                        domain={[-0.2, 1.2]}
                                        ticks={[0, 1]}
                                        width={90}
                                        tickFormatter={(v: number) =>
                                            v === 1 ? "Відчинено" : "Закрито"
                                        }
                                    />
                                    <Tooltip
                                        labelFormatter={(id) => timeById[String(id)] ?? ""}
                                        formatter={(value) => [
                                            Number(value) === 1 ? "Відчинено" : "Закрито",
                                            "Стан дверей",
                                        ]}
                                    />
                                    {openAreas.map((area, idx) => (
                                        <ReferenceArea
                                            key={idx}
                                            x1={area.x1}
                                            x2={area.x2}
                                            fill="#b23a2b"
                                            fillOpacity={0.15}
                                        />
                                    ))}
                                    <Line
                                        type="stepAfter"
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
                        Червоним виділено проміжки часу, коли двері були відчинені.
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
                        <div className={`rounded-lg px-4 py-3 text-lg font-semibold ${statusStyle}`}>
                            {statusText}
                        </div>
                    </div>

                    <div className="bg-paper border border-line p-6 rounded-2xl shadow-sm">
                        <h2 className="text-lg font-medium text-choco-700 mb-3">
                            Статистика
                        </h2>
                        <p className="text-choco-700">
                            Відкриттів за останні {readings.length} вимірювань:{" "}
                            <span className="font-bold">{openCount}</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}