# Weather App

A simple and responsive weather application built with Next.js, TypeScript, and Tailwind CSS that fetches weather data from the OpenWeatherMap API.

## Features

- 🌤️ Real-time weather information for any city
- 🎨 Beautiful and responsive UI with Tailwind CSS
- ⚡ Fast and efficient with Next.js App Router
- 🔍 Search functionality with loading states
- 📱 Mobile-friendly design
- ❌ Error handling for invalid cities or API issues

## Getting Started

### Prerequisites

- Node.js 18 or higher
- OpenWeatherMap API key (free at [openweathermap.org](https://openweathermap.org/api))

### Installation

1. Clone the repository or extract the project files

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory:
   ```bash
   cp .env.example .env.local
   ```

4. Add your OpenWeatherMap API key to `.env.local`:
   ```
   OPENWEATHERMAP_API_KEY=your_actual_api_key_here
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Routes

- `GET /api/weather?city={city_name}` - Fetch weather data for a specific city

## Project Structure

```
src/
├── app/
│   ├── api/weather/
│   │   └── route.ts          # Weather API endpoint
│   ├── globals.css           # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
└── components/
    ├── SearchForm.tsx       # City search component
    └── WeatherCard.tsx      # Weather display component
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **OpenWeatherMap API** - Weather data source

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENWEATHERMAP_API_KEY` | Your OpenWeatherMap API key | Yes |

## Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).