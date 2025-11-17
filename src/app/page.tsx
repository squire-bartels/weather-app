'use client'

import { useState } from 'react'
import WeatherCard from '@/components/WeatherCard'
import SearchForm from '@/components/SearchForm'

export default function Home() {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async (city: string) => {
    setLoading(true)
    setError('')
    
    try {
      const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`)
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch weather data')
      }
      
      setWeatherData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setWeatherData(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 p-4">
      <div className="container mx-auto max-w-2xl">
        <div className="text-center py-8">
          <h1 className="text-4xl font-bold text-white mb-2">Weather App</h1>
          <p className="text-blue-100">Get current weather information for any city</p>
        </div>
        
        <SearchForm onSearch={handleSearch} loading={loading} />
        
        {error && (
          <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            <p className="font-medium">Error:</p>
            <p>{error}</p>
          </div>
        )}
        
        {weatherData && <WeatherCard data={weatherData} />}
      </div>
    </main>
  )
}