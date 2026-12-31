import type { HealthResponse } from '../lib/api'
import { BrandMark, ConnectionDiagram, HudIcon, MotionToggle } from './HudGraphics'

type AuthControlsProps = {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

export function AuthControls({ theme, onToggleTheme }: AuthControlsProps) {
  const isLight = theme === 'light'

  return (
    <div className="auth-controls">
      <MotionToggle />
      <button
        type="button"
        className="app-theme-toggle"
        onClick={onToggleTheme}
        aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      >
        <HudIcon kind={isLight ? 'moon' : 'sun'} />
        {isLight ? 'Dark mode' : 'Light mode'}
      </button>
    </div>
  )
}

export function AuthIntro() {
  return (
    <div className="hero-copy">
      <div className="auth-brand">
        <BrandMark />
        <strong>OmniDesk</strong>
        <span>Gmail + Telegram</span>
      </div>

      <h1>All your conversations, one focused workspace.</h1>

      <p className="description">
        Bring Gmail and Telegram into one workspace. Connect your accounts,
        find what matters, and give every conversation your full attention.
      </p>
      <ConnectionDiagram />
    </div>
  )
}

type BackendStatusCardProps = {
  isLoading: boolean
  health: HealthResponse | null
  error: string | null
}

export function BackendStatusCard({ isLoading, health, error }: BackendStatusCardProps) {
  const status = isLoading ? 'loading' : error ? 'error' : 'connected'

  return (
    <div className="status-card" data-status={status} aria-live="polite">
      <span className="status-indicator" aria-hidden="true" />

      {isLoading && (
        <p className="status loading">Checking backend connection...</p>
      )}

      {!isLoading && health && (
        <p className="status success">
          Backend is connected. Status: {health.status}
        </p>
      )}

      {!isLoading && error && (
        <p className="status failure">{error}</p>
      )}
    </div>
  )
}
