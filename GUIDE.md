# Weather Dashboard: Poori Guide (Open-Meteo API + React)

Is guide mein step by step samjhaya hai ki yeh project kaise bana, har file kya karti hai, aur API ko React mein kaise jodte hain. Ise upar se neeche ek baar padho, phir code kholke saath-saath milao.

---

## 1. Hum bana kya rahe hain?

Ek React app jo **Ahmedabad ka live weather** dikhata hai:

- Temperature, feels-like, humidity, wind speed, precipitation aur weather condition
- Weather ke hisaab se icon (dhoop, baadal, baarish…)
- Data aane tak **loading** skeleton
- Kuch galat ho jaye toh **error** message aur "Try again" button
- Mobile, tablet aur desktop teeno par sahi layout (**responsive**)

Data **Open-Meteo** se aata hai. Yeh ek free weather API hai jismein API key ki zaroorat nahi padti.

---

## 2. Basic concepts (pehle yeh samjho)

### API kya hai?
API ek "menu" ki tarah hai. Tum ek URL par request bhejte ho, aur server tumhe data wapas deta hai, aksar **JSON** format mein.

### Humara API URL

```
https://api.open-meteo.com/v1/forecast
  ?latitude=23.0225
  &longitude=72.5714
  &current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m
  &timezone=Asia/Kolkata
```

| Part | Matlab |
|---|---|
| `https://api.open-meteo.com/v1/forecast` | **Endpoint**: server ka woh address jahan request jaati hai |
| `?` | Iske baad **query parameters** shuru hote hain |
| `latitude`, `longitude` | Ahmedabad ki location |
| `current=...` | Humein **abhi** ka kaunsa data chahiye (comma se alag) |
| `timezone=Asia/Kolkata` | Time India ke hisaab se aaye |
| `&` | Do parameters ke beech ka separator |

> **Tip:** Yeh URL seedha browser ke address bar mein paste karo. Tumhe raw JSON dikh jayega. Kisi bhi API ko samajhne ka yeh sabse aasaan tareeka hai.

> **Brief mein ek galti thi:** URL mein `¤t=` likha tha. Woh copy-paste mein toota hua `&current=` hai (`&curren` ek HTML symbol ban jaata hai). Sahi version `&current=` hai.

### JSON response kaisa dikhta hai

```json
{
  "latitude": 23.0,
  "longitude": 72.625,
  "timezone": "Asia/Kolkata",
  "current_units": {
    "temperature_2m": "°C",
    "relative_humidity_2m": "%",
    "wind_speed_10m": "km/h",
    "precipitation": "mm"
  },
  "current": {
    "time": "2026-12-04T12:00",
    "temperature_2m": 29.1,
    "relative_humidity_2m": 33,
    "apparent_temperature": 30.2,
    "is_day": 1,
    "precipitation": 0.0,
    "weather_code": 0,
    "wind_speed_10m": 4.5
  }
}
```

- `current` mein **values** hain, aur `current_units` mein unki **units**.
- `weather_code` ek number hai (WMO code). `0` = clear sky, `61` = halki baarish, `95` = thunderstorm. Is number ko text aur icon mein badalne ka kaam `src/data/weatherCodes.js` karta hai.
- `is_day` ki value `1` matlab din, `0` matlab raat.

### `fetch`, `async` / `await`
`fetch(url)` browser se request bhejta hai aur ek **Promise** deta hai. Promise matlab "jawab baad mein aayega". `await` ka matlab hai "jawab aane tak ruko":

```js
const response = await fetch(url)   // server ka jawab (headers + status)
const data = await response.json()  // body ko JSON se JS object mein badlo (parse)
```

`response.ok` tab `true` hota hai jab status 200 se 299 ke beech ho. Iske bahar wala har status error hai.

### React ke 2 hooks jo yahan kaam aate hain
- **`useState`**: component ki "memory". Value badlo toh UI dobara render hota hai.
- **`useEffect`**: render ke **baad** koi side-effect chalana, jaise API call. Dependency array `[x]` ka matlab hai: "jab `x` badle tab dobara chalao".

---

## 3. Folder structure

```
weather-dashboard/
├── src/
│   ├── api/
│   │   └── openMeteo.js        ← API URL banana, fetch karna, response check karna
│   ├── hooks/
│   │   └── useWeather.js       ← loading / data / error ki state sambhalna
│   ├── components/
│   │   ├── Header.jsx          ← shehar ka naam, time, Refresh button
│   │   ├── CurrentWeather.jsx  ← bada temperature wala card + icon
│   │   ├── StatCard.jsx        ← chhote 4 cards (feels like, humidity...)
│   │   ├── WeatherIcon.jsx     ← SVG weather icons
│   │   ├── LoadingState.jsx    ← loading skeleton
│   │   └── ErrorState.jsx      ← error card + Try again
│   ├── data/
│   │   ├── weatherCodes.js     ← weather_code → "Clear sky" + icon
│   │   └── sampleWeather.js    ← purana sample data (ab use nahi hota)
│   ├── App.jsx                 ← sab ko jodta hai, decide karta hai kya dikhana hai
│   ├── main.jsx                ← React app ko page par mount karta hai
│   └── index.css               ← saari styling (glassmorphism, responsive)
└── public/                     ← images (sky, weather art)
```

**Design ka idea, "separation of concerns":**
- `api/` ko React ke baare mein kuch nahi pata. Woh sirf network ka kaam karta hai.
- `hooks/` ko UI ke baare mein kuch nahi pata. Woh sirf state sambhalta hai.
- `components/` ko network ke baare mein kuch nahi pata. Woh sirf data dikhate hain.

Isse har hissa chhota, samajhne mein aasaan aur alag se test karne layak rehta hai.

---

## 4. Data ka safar (data flow)

```
Page khula
   │
   ▼
App.jsx  ──calls──▶  useWeather()  (hook)
                          │
                          │ useEffect chala (page load par)
                          ▼
                 fetchCurrentWeather()   (api/openMeteo.js)
                          │
                          │ fetch(URL) ───────▶ api.open-meteo.com
                          │ ◀───── JSON ───────
                          │ check: sab fields hain?
                          ▼
             setData(json) / setError(message)
                          │
                          ▼
App.jsx dobara render hota hai:
   data nahi + loading  →  <LoadingState />
   data nahi + error    →  <ErrorState />  (Try again)
   data hai             →  <CurrentWeather /> + 4 × <StatCard />
```

---

## 5. File-by-file samjho

### 5.1 `src/api/openMeteo.js`: API se baat karna

**(a) URL banana.** URL haath se jodne ke bajaye `URLSearchParams` use karte hain. Yeh special characters (jaise `/` aur `,`) ko apne aap sahi tarah encode kar deta hai:

```js
const params = new URLSearchParams({
  latitude: place.latitude,
  longitude: place.longitude,
  current: CURRENT_FIELDS.join(','),
  timezone: place.timezone,
})
return `${BASE_URL}?${params}`
```

> Network tab mein tumhe `%2C` aur `%2F` dikhenge. Yeh `,` aur `/` ke encoded roop hain, isliye ghabrao mat.

**(b) Timeout.** Agar server 12 second tak jawab na de, toh request cancel ho jaati hai:

```js
const timeout = AbortSignal.timeout(12000)
const combined = signal ? AbortSignal.any([signal, timeout]) : timeout
```

`AbortSignal.any` do signals ko jodta hai. Request tab cancel hogi jab inmein se koi bhi ek "abort" bole: ya toh caller ne cancel kiya, ya timeout ho gaya.

**(c) Teen tarah ke errors alag-alag pakadna:**

| Kya hua | Kaise pata chala | User ko message |
|---|---|---|
| Internet nahi / server tak nahi pahunche | `fetch` khud throw karta hai | "Could not reach the weather service…" |
| Server ne error status diya (400, 500…) | `response.ok === false` | Server ka `reason`, ya HTTP code |
| Jawab aaya, par data adhoora hai | Validation fail | "The weather data was incomplete…" |

**(d) Validation: response par aankh band karke bharosa mat karo.**

```js
const missing = CURRENT_FIELDS.filter(key => !Number.isFinite(current?.[key]))
if (!current?.time || !data.current_units || missing.length > 0) {
  throw new Error('The weather data was incomplete. Please try again.')
}
```

- `?.` (optional chaining) ka matlab hai: "agar `current` undefined hai toh crash mat karo, bas `undefined` de do".
- `Number.isFinite` check karta hai ki value sach mein ek number hai, `null` ya text nahi.

### 5.2 `src/hooks/useWeather.js`: state ka dimaag

Hook in cheezon ko track karta hai:

| State | Kya hai |
|---|---|
| `data` | Aakhri baar jo sahi JSON aaya |
| `status` | `'loading'`, `'success'` ya `'error'` |
| `error` | Error message (khaali string matlab koi error nahi) |
| `updatedAt` | Data kab aaya (footer mein dikhta hai) |
| `requestId` | Har refresh par +1 hone wala counter |

**Main trick:** `useEffect` ki dependency `[requestId]` hai.
- Page load par effect ek baar chalta hai, yaani pehli request.
- Refresh button sirf `setRequestId(id => id + 1)` karta hai. `requestId` badla, toh effect dobara chala, aur nayi request gayi.

```js
useEffect(() => {
  const controller = new AbortController()
  fetchCurrentWeather({ signal: controller.signal })
    .then(json => { setData(json); setStatus('success'); ... })
    .catch(err => {
      if (controller.signal.aborted) return
      setError(err.message); setStatus('error')
    })
  return () => controller.abort()   // ← cleanup
}, [requestId])
```

**Cleanup (`return () => controller.abort()`) kyun zaroori hai?**
1. Agar user jaldi-jaldi do baar Refresh dabaye, toh purani request cancel ho jaati hai. Warna purana, dheema jawab baad mein aakar naye data ko overwrite kar sakta hai. Ise **race condition** kehte hain.
2. Component hat jaye (unmount), toh uske baad state set karne ki koshish nahi hoti.
3. Development mein React **StrictMode** effect ko jaan-boojh kar do baar chalata hai, taaki aisi galtiyan pakdi ja sakein. Isliye Network tab mein dev mode mein pehli request **"(canceled)"** dikhegi aur doosri **200**. Yeh normal hai. Production build mein sirf ek request jaati hai.

**`refreshing` alag se kyun hai?** `status` batata hai ki humare paas kya hai, aur `refreshing` batata hai ki abhi koi request chal rahi hai ya nahi. Isse Refresh button ghoomta hai aur disable ho jaata hai, jabki purana data screen par dikhta rehta hai.

### 5.3 `src/App.jsx`: kya dikhana hai, yeh decide karna

```js
if (!data && status === 'loading')   content = <LoadingState />
else if (!data)                      content = <ErrorState ... />
else                                 content = <dashboard />
```

Ek aur case bhi sambhala hai: **data pehle se hai, aur refresh fail ho gaya.** Tab purana data screen par rehta hai aur footer mein chhota error dikhta hai. User ki screen khaali karna bura UX hota hai.

`current?.is_day === 0 ? 'night' : 'day'` se background theme bhi badalti hai: din mein din ka asmaan, raat mein raat ka.

### 5.4 Components

- **`Header.jsx`**: API se time `"2026-12-04T12:00"` aata hai, bina timezone ke. Hum `+05:30` jodkar `Date` banate hain aur `timeZone: 'Asia/Kolkata'` ke saath format karte hain. Isse time sahi dikhta hai, chahe dekhne wale ka computer kisi bhi timezone mein ho.
- **`CurrentWeather.jsx`**: `describeWeather(weather_code)` se label ("Clear sky") aur icon ka naam milta hai. Din mein partly cloudy ho toh ek special image dikhti hai, baaki cases mein SVG icon.
- **`StatCard.jsx`**: ek reusable card. App mein yeh 4 baar alag-alag props ke saath use hota hai, yaani ek component, kai jagah.
- **`LoadingState.jsx`**: wahi `hero-card` aur `stat-card` classes use karta hai jo asli cards karte hain, isliye data aane par layout "jump" nahi karta.
- **`ErrorState.jsx`**: `role="alert"` lagaya hai, taaki screen reader error ko turant padh de (accessibility).

### 5.5 `src/index.css`: styling

- **Glassmorphism** ka formula: halka transparent background + `backdrop-filter: blur(...)` + patla roshan border + soft shadow.
- **Responsive:** `@media (max-width: 860px)` par 4 cards 2 column mein aa jaate hain, aur `max-width: 600px` par hero card ka layout vertical ho jaata hai.
- **Skeleton shimmer:** ek gradient ko `background-position` animate karke chalaya jaata hai. `prefers-reduced-motion` wale users ke liye animation band ho jaata hai.

---

## 6. Chalana (run karna)

```sh
cd weather-dashboard
npm install        # pehli baar
npm run dev        # http://localhost:5173 kholo
```

> Windows PowerShell mein script error aaye toh `npm.cmd run dev` use karo.

Production build:
```sh
npm run build
npm run preview
```

---

## 7. Testing: har state ko khud dekho

Chrome mein **F12** dabake DevTools kholo.

| Kya test karna hai | Kaise |
|---|---|
| **Success** | Page normal kholo. Live data dikhna chahiye |
| **Loading skeleton** | Network tab → "No throttling" dropdown → **Slow 3G** chuno → page reload karo |
| **Error (pehli baar)** | Network tab → dropdown → **Offline** chuno → reload karo. Error card + "Try again" aana chahiye |
| **Try again** | Offline se wapas "No throttling" karo → **Try again** dabao. Data aa jana chahiye |
| **Refresh fail** | Data aane ke baad Offline karo → **Refresh** dabao. Purana data rahega + neeche error |
| **Responsive** | DevTools mein **Ctrl+Shift+M** dabao (device toolbar) → iPhone / iPad chuno |

---

## 8. Demo video kaise record karein (deliverable)

Video mein teen cheezein dikhni chahiye: **API request**, **screen par data**, aur **Network tab mein response**.

**Tayari:**
1. `npm run dev` chalao, Chrome mein `http://localhost:5173` kholo.
2. Recorder kholo. Windows mein **Win + Alt + R** (Xbox Game Bar), ya OBS Studio.

**Script (lagbhag 1 se 2 minute):**
1. **(0:00)** Dashboard dikhao: "Yeh Ahmedabad ka live weather dashboard hai, data Open-Meteo API se aata hai."
2. **(0:10)** **F12** dabao → **Network** tab → filter mein **Fetch/XHR** chuno, aur search box mein `forecast` likho.
3. **(0:20)** Page **reload** karo (Ctrl+R). Request list mein `forecast?latitude=23.0225...` dikhegi.
   - Dev mode mein ek "(canceled)" request bhi dikhegi. Batao ki yeh React StrictMode ki wajah se hai.
4. **(0:30)** Request par click karo:
   - **Headers** tab: Request URL, Method `GET`, Status `200 OK` dikhao.
   - **Payload** tab: latitude, longitude, current, timezone parameters dikhao.
   - **Preview** tab: JSON kholo → `current` expand karo → `temperature_2m` dikhao.
5. **(0:50)** Screen par wahi values milao: "JSON mein `temperature_2m: 29.1` hai, screen par 29°C dikh raha hai. Humidity 33 hai, screen par bhi 33%."
6. **(1:05)** **Refresh** button dabao → Network tab mein nayi request aati dikhao.
7. **(1:15)** Error handling: throttling dropdown → **Offline** → Refresh dabao → error message dikhao → wapas **No throttling** → Refresh → data wapas aa gaya.
8. **(1:30)** Responsive: **Ctrl+Shift+M** → mobile view dikhao.

---

## 9. Common galtiyan (aur unse kaise bache)

| Galti | Kya hota hai | Sahi tareeka |
|---|---|---|
| `useEffect` ke andar seedha `async` function dena | React warning, cleanup toot jaata hai | Effect ke andar promise chalao, ya andar ek async function banake call karo |
| `response.ok` check na karna | 404 ya 500 par bhi code JSON parse karke crash ho jaata hai | Pehle `if (!response.ok) throw ...` |
| Cleanup na karna | Race condition, purana data naye ko overwrite kar deta hai | `AbortController` + `return () => controller.abort()` |
| Response ko bina check kiye use karna | `undefined.toFixed` jaise crash | Fields validate karo |
| Error par screen khaali kar dena | Bura UX | Purana data rakho, chhota message dikhao |
| Units hardcode karna (`'°C'`) | API units badle toh UI galat ho jaata hai | `current_units` se lo |
| Dependency array bhool jaana | Effect har render par chalta hai, yaani infinite requests | `[requestId]` jaise sahi dependencies do |

---

## 10. Practice ke liye exercises

1. **Hourly forecast jodo:** URL mein `&hourly=temperature_2m&forecast_days=1` jodo, aur agle 6 ghante ka temperature ek row mein dikhao.
2. **Shehar badlo:** `AHMEDABAD` jaisa ek aur object banao (jaise Mumbai: `19.076, 72.8777`) aur ek dropdown se shehar chuno. Hint: `place` ko `useWeather` mein pass karo aur effect ki dependency mein daalo.
3. **Auto refresh:** har 10 minute mein data apne aap refresh ho. Hint: `setInterval` + cleanup mein `clearInterval`.
4. **°C / °F toggle:** URL mein `&temperature_unit=fahrenheit` jodkar dekho.
5. **Sunrise / sunset:** `&daily=sunrise,sunset&forecast_days=1` se do naye cards banao.

---

## 11. Aage padhne ke liye

- Open-Meteo docs: https://open-meteo.com/en/docs (yahan saare parameters ki list hai)
- React `useEffect` aur data fetching: https://react.dev/learn/synchronizing-with-effects
- MDN `fetch`: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
- MDN `AbortController`: https://developer.mozilla.org/en-US/docs/Web/API/AbortController
