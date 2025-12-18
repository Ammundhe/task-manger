import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Cloud, Droplet, Wind } from 'lucide-react';
import { fetchWeather, getWeatherLogs } from '../services/api';
import type { WeatherData } from '../types';

function WeatherSection() {
  const [city, setCity] = useState('London');
  const [weatherLogs, setWeatherLogs] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadWeatherLogs();
  }, []);

  const loadWeatherLogs = async () => {
    try {
      const data = await getWeatherLogs();
      setWeatherLogs(data);
    } catch (err) {
      console.error('Failed to load weather logs:', err);
    }
  };

  const handleFetchWeather = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await fetchWeather(city);
      loadWeatherLogs();
      setCity('');
    } catch (err) {
      setError('Failed to fetch weather data. Please check your API key.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mt-12">
      <CardHeader className="pb-8">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-3 text-3xl font-bold">
              <div className="p-3 rounded-2xl bg-linear-to-br from-purple-500 to-indigo-600">
                <Cloud className="h-7 w-7 text-white" />
              </div>
              Weather Integration
            </CardTitle>
            <CardDescription className="mt-3 text-base">
              Fetch real-time weather data from OpenWeatherMap API
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleFetchWeather} className="flex gap-3 mb-8">
          <Input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name"
            required
            className="flex-1 h-12 rounded-xl border-2 focus:border-primary transition-colors text-base"
          />
          <Button
            type="submit"
            disabled={loading}
            className="h-12 rounded-xl font-semibold transition-all hover:scale-[1.02]"
          >
            {loading ? 'Fetching...' : 'Get Weather'}
          </Button>
        </form>

        {error && (
          <div className="bg-destructive/10 backdrop-blur-sm border-2 border-destructive/30 text-destructive px-6 py-4 rounded-2xl mb-8 font-medium">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {weatherLogs.map((log, index) => (
            <Card
              key={log.id}
              className="bg-linear-to-br from-purple-500 via-violet-600 to-indigo-600 text-white border-0 transition-all duration-300 hover:scale-[1.03]"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              <CardContent className="p-7">
                <h3 className="text-2xl font-bold mb-3">{log.city}</h3>
                <div className="text-6xl font-black my-6">
                  {Math.round(log.temperature)}°C
                </div>
                <p className="text-lg capitalize mb-6 opacity-95 font-medium">
                  {log.description}
                </p>
                <div className="space-y-3 text-sm opacity-95">
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-3 py-2 rounded-xl">
                    <Droplet className="h-4 w-4" />
                    <span className="font-medium">Humidity: {log.humidity}%</span>
                  </div>
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-3 py-2 rounded-xl">
                    <Wind className="h-4 w-4" />
                    <span className="font-medium">Wind: {log.wind_speed} m/s</span>
                  </div>
                  <p className="text-xs mt-4 opacity-75 font-medium">
                    {new Date(log.created_at).toLocaleString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {weatherLogs.length === 0 && !loading && (
          <div className="text-center py-16">
            <div className="w-24 h-24 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-5">
              <Cloud className="h-12 w-12 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground font-medium text-lg">
              No weather data yet. Enter a city name above to fetch weather information.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default WeatherSection;
