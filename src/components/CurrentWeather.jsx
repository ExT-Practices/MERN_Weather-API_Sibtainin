import WeatherIcon from './WeatherIcon.jsx'
import { describeWeather } from '../data/weatherCodes.js'

export default function CurrentWeather({ current, units }) {
  const { label, icon } = describeWeather(current.weather_code)
  const isDay = current.is_day === 1

  return (
    <section className="hero-card">
      <div className="hero-card__main">
        <p className="hero-card__eyebrow">Right now</p>
        <div className="hero-card__temp">
          {Math.round(current.temperature_2m)}
          <span className="hero-card__deg">{units.temperature_2m}</span>
        </div>
        <p className="hero-card__condition">{label}</p>
        <p className="hero-card__sub">
          Feels like {Math.round(current.apparent_temperature)}
          {units.apparent_temperature}
        </p>
      </div>
      <div className="hero-card__icon">
        {isDay && icon === 'partly' ? (
          <img className="weather-art" src="/partly-clear.png" alt="" />
        ) : !isDay && (icon === 'clear' || icon === 'partly') ? (
          <img className="weather-art weather-art--night" src="/night-weather.png" alt="" />
        ) : <WeatherIcon type={icon} isDay={isDay} size={160} />}
      </div>
    </section>
  )
}


