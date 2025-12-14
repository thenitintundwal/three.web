'use client'

import { useEffect, useRef, useState } from 'react'

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'spline-viewer': {
        url: string
      }
    }
  }
}

export default function SplineBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [hasError, setHasError] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const errorTimeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    // Don't load if there was an error
    if (hasError) return

    // Check if script is already loaded
    if (document.querySelector('script[src*="spline-viewer"]')) {
      setIsLoaded(true)
      return
    }

    // Set a timeout to catch errors early
    errorTimeoutRef.current = setTimeout(() => {
      const viewer = containerRef.current?.querySelector('spline-viewer')
      if (viewer && !isLoaded) {
        console.warn('Spline viewer taking too long to load, disabling')
        setHasError(true)
      }
    }, 10000) // 10 second timeout

    // Dynamically load Spline viewer with error handling
    const script = document.createElement('script')
    script.type = 'module'
    script.src = 'https://unpkg.com/@splinetool/viewer@1.9.59/build/spline-viewer.js'
    script.async = true

    script.onerror = () => {
      console.warn('Failed to load Spline viewer script')
      setHasError(true)
      if (errorTimeoutRef.current) {
        clearTimeout(errorTimeoutRef.current)
      }
    }

    script.onload = () => {
      setIsLoaded(true)
      if (errorTimeoutRef.current) {
        clearTimeout(errorTimeoutRef.current)
      }
    }

    document.body.appendChild(script)

    return () => {
      if (errorTimeoutRef.current) {
        clearTimeout(errorTimeoutRef.current)
      }
      // Only remove if script still exists
      const existingScript = document.querySelector('script[src*="spline-viewer"]')
      if (existingScript && document.body.contains(existingScript)) {
        document.body.removeChild(existingScript)
      }
    }
  }, [hasError, isLoaded])

  // Handle global errors from Spline viewer
  useEffect(() => {
    if (hasError) return

    const handleError = (event: ErrorEvent) => {
      // Check if error is from Spline viewer
      if (
        event.message?.includes('buffer') ||
        event.message?.includes('Data read') ||
        event.filename?.includes('spline-viewer')
      ) {
        console.warn('Spline viewer error detected, disabling 3D background:', event.message)
        setHasError(true)
        event.preventDefault()
        event.stopPropagation()
        return false
      }
    }

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason
      if (
        typeof reason === 'string' && reason.includes('buffer') ||
        reason?.message?.includes('buffer') ||
        reason?.message?.includes('Data read')
      ) {
        console.warn('Spline viewer promise rejection, disabling 3D background')
        setHasError(true)
        event.preventDefault()
      }
    }

    window.addEventListener('error', handleError, true)
    window.addEventListener('unhandledrejection', handleUnhandledRejection)

    return () => {
      window.removeEventListener('error', handleError, true)
      window.removeEventListener('unhandledrejection', handleUnhandledRejection)
    }
  }, [hasError])

  // If there's an error, don't render the Spline viewer
  if (hasError) {
    return null
  }

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 opacity-40 pointer-events-none">
      {/* @ts-ignore - Spline viewer custom element */}
      {/* <spline-viewer url="https://prod.spline.design/iWJ52M3q8o-C9Z3M/scene.splinecode"></spline-viewer> */}
    </div>
  )
}

