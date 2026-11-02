"use client";
import { useEffect, useState } from "react";

export const API_URL = (
    process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export interface SensorRecord {
    id: string;
    timestamp: string;
    sensorName: string;
    value: number;
    unit?: string;
}

export function useSensorData(path: string, limit = 12, intervalMs = 5000) {
    const [records, setRecords] = useState<SensorRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        let active = true;

        async function load() {
            try {
                const res = await fetch(`${API_URL}/${path}`, { cache: "no-store" });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data: SensorRecord[] = await res.json();
                if (!active) return;
                const sorted = [...data].sort(
                    (a, b) =>
                        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
                );
                setRecords(sorted.slice(-limit));
                setError(false);
            } catch {
                if (active) setError(true);
            } finally {
                if (active) setLoading(false);
            }
        }

        load();
        const timer = setInterval(load, intervalMs);
        return () => {
            active = false;
            clearInterval(timer);
        };
    }, [path, limit, intervalMs]);

    return { records, loading, error };
}