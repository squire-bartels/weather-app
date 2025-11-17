interface WeatherData {
  city: string
  country: string
  temperature: number
  description: string
  icon: string
  humidity: number
  windSpeed: number
  pressure: number
  feelsLike: number
}

interface WeatherCardProps {
  data: WeatherData
}

export default function WeatherCard({ data }: WeatherCardProps) {
  const {
    city,
    country,
    temperature,
    description,
    icon,
    humidity,
    windSpeed,
    pressure,
    feelsLike,
  } = data

  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`

  return (
    <div className="mt-6 bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">
              {city}, {country}
            </h2>
            <p className="text-blue-100 capitalize">{description}</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold">{temperature}°C</div>
            <div className="text-sm text-blue-100">Feels like {feelsLike}°C</div>
          </div>
        </div>
        <div className="flex items-center justify-center mt-4">
          <img
            src={iconUrl}
            alt={description}
            className="w-16 h-16"
          />
        </div>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{humidity}%</div>
            <div className="text-sm text-gray-600">Humidity</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{windSpeed} m/s</div>
            <div className="text-sm text-gray-600">Wind Speed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{pressure} hPa</div>
            <div className="text-sm text-gray-600">Pressure</div>
          </div>
        </div>
      </div>
    </div>
  )
}