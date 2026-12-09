import { useEffect, useState } from 'react'
import { fetchCurrentWeather } from '../api/openMeteo.js'

// status is one of:
//   'loading'  first request in flight, nothing to show yet
//   'success'  we have data
//   'error'    the request failed; `data` may still hold the last good readings
//
// How it works: `requestId` is a counter. The effect below runs whenever it
// changes, so "refresh" just means "add 1 to requestId".
export function useWeather() {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [updatedAt, setUpdatedAt] = useState(null)
  const [requestId, setRequestId] = useState(0)
  const [finishedId, setFinishedId] = useState(-1)

  useEffect(() => {
    // AbortController lets us cancel this request if the component unmounts
    // or a newer request starts, so an old, slow response can't overwrite new data.
    const controller = new AbortController()

    fetchCurrentWeather({ signal: controller.signal })
      .then(json => {
        setData(json)
        setStatus('success')
        setError('')
        setUpdatedAt(new Date())
      })
      .catch(err => {
        if (controller.signal.aborted) return // cancelled on purpose: not an error
        setError(err.message)
        setStatus('error')
      })
      .finally(() => {
        if (!controller.signal.aborted) setFinishedId(requestId)
      })

    return () => controller.abort()
  }, [requestId])

  // A request is in flight until the effect reports that this id finished.
  const refreshing = finishedId !== requestId
  const refresh = () => setRequestId(id => id + 1)

  return { data, status, error, refreshing, updatedAt, refresh }
}
