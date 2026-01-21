"use client"
import { useEffect, useState } from "react"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"
import { fetchBlynkData, type SmartMeterData } from "@/lib/blynk"

type SmartMeterWithTimestamp = SmartMeterData & {
  timestamp: string
}

export default function AnalyticsPage() {
  const [data, setData] = useState<SmartMeterWithTimestamp[]>([])

  useEffect(() => {
    const interval = setInterval(async () => {
      const newData = await fetchBlynkData()
      setData((prev) => [...prev.slice(-19), { ...newData, timestamp: new Date().toLocaleTimeString() }]) // Maintain only last 20 data points
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">Analytics</h1>
        <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base">
          Real-time energy consumption trends
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Voltage Chart */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 rounded-xl">
          <h2 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4">Voltage (V)</h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="timestamp" tick={{ fontSize: 12 }} stroke="#737373" />
              <YAxis tick={{ fontSize: 12 }} stroke="#737373" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e5e5",
                  borderRadius: "8px",
                }}
              />
              <Line type="monotone" dataKey="V0" stroke="#2563eb" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Current Chart */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 rounded-xl">
          <h2 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4">Current (A)</h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="timestamp" tick={{ fontSize: 12 }} stroke="#737373" />
              <YAxis tick={{ fontSize: 12 }} stroke="#737373" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e5e5",
                  borderRadius: "8px",
                }}
              />
              <Line type="monotone" dataKey="V1" stroke="#10b981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Power Chart */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 rounded-xl mt-6">
        <h2 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4">Power (W)</h2>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
            <XAxis dataKey="timestamp" tick={{ fontSize: 12 }} stroke="#737373" />
            <YAxis tick={{ fontSize: 12 }} stroke="#737373" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e5e5",
                borderRadius: "8px",
              }}
            />
            <Line type="monotone" dataKey="V2" stroke="#f59e0b" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
