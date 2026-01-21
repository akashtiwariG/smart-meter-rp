"use client"
import { useEffect, useState } from "react"
import DataCard from "./components/DataCard"
import { fetchBlynkData, type SmartMeterData, setRelayState, getRelayState } from "../lib/blynk"

export default function HomePage() {
  const [data, setData] = useState<SmartMeterData | null>(null)
  const [relayState, setRelayStateLocal] = useState<boolean>(false)

  // Fetch Dashboard Data + Relay State
  useEffect(() => {
    const interval = setInterval(async () => {
      const newData = await fetchBlynkData()
      const rState = await getRelayState() // 👈 Fetch relay state

      if (newData) {
        setData(newData)
        setRelayStateLocal(rState === 1)
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  // Relay Button Handler
  const toggleRelay = async () => {
    const newState = !relayState
    setRelayStateLocal(newState)
    await setRelayState(newState ? 1 : 0) // Send update to Blynk
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-12 py-12">
      <div className="w-full max-w-[1600px]">
        <div className="mb-12 text-center">
          <div className="inline-block px-6 py-2 bg-black rounded-full mb-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">Smart Meter Dashboard</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg sm:text-xl mt-4">
            Monitor your real-time energy consumption
          </p>
        </div>

        <div className="mb-12 bg-black rounded-2xl p-8 shadow-2xl">
          <div className="flex items-center justify-between flex-wrap gap-6">
            <div>
              <h2 className="font-bold text-2xl text-white mb-2">Relay Control</h2>
              <p className="text-lg text-white/90">
                Status:{" "}
                <span className={`font-semibold ${relayState ? "text-emerald-300" : "text-white/70"}`}>
                  {relayState ? "Active" : "Inactive"}
                </span>
              </p>
            </div>
            <button
              className={`px-8 py-4 rounded-xl font-semibold text-white text-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-105 ${
                relayState ? "bg-rose-500 hover:bg-rose-600" : "bg-emerald-500 hover:bg-emerald-600"
              }`}
              onClick={toggleRelay}
            >
              {relayState ? "Turn Off" : "Turn On"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <DataCard label="Voltage" value={data?.V0 ?? "--"} unit="V" color="blue" />
          <DataCard label="Current" value={data?.V1 ?? "--"} unit="A" color="teal" />
          <DataCard label="Power" value={data?.V2 ?? "--"} unit="W" color="emerald" />
          <DataCard label="Energy" value={data?.V3 ?? "--"} unit="kWh" color="amber" />
          <DataCard label="Frequency" value={data?.V4 ?? "--"} unit="Hz" color="violet" />
          <DataCard label="Power Factor" value={data?.V5 ?? "--"} color="rose" />
        </div>
      </div>
    </div>
  )
}
