"use client";
import { useEffect, useState } from "react";
import { API_URL } from "./useSensorData";

export interface SensorAlert {
    message: string;
    temperature?: number;
    sensorName: string;
    timestamp: string;
    severity: "critical" | "warning";
}

export function useAlerts(path: string, max = 5) {
    const [alerts, setAlerts] = useState<SensorAlert[]>([]);

    useEffect(() => {
        const eventSource = new EventSource(`${API_URL}/${path}`);

        eventSource.onmessage = (event) => {
            const alert: SensorAlert = JSON.parse(event.data);
            setAlerts((prev) => [alert, ...prev].slice(0, max));
        };

        // Не закриваємо з'єднання: EventSource перепідключиться сам
        eventSource.onerror = (error) => {
            console.error("SSE Error:", error);
        };

        return () => {
            eventSource.close();
        };
    }, [path, max]);

    return alerts;
}