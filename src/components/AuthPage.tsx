import { useState } from 'react'

type AuthPageProps = {
  mode: 'login' | 'register'
}

export function AuthPage({ mode }: AuthPageProps) {
  const [statusMessage, setStatusMessage] = useState('')

  const isLogin = mode === 'login'

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '')

    if (!isLogin) {
      const password = String(formData.get('password') ?? '')
      const confirmPassword = String(formData.get('confirmPassword') ?? '')

      if (password !== confirmPassword) {
        setStatusMessage('Passwords do not match. Please re-enter them.')
        return
      }
    }

    setStatusMessage(
      isLogin
        ? `Demo login submitted for ${email}. No backend is connected.`
        : `Demo registration submitted for ${email}. No backend is connected.`,
    )
    event.currentTarget.reset()
  }

  return (
    <section className="auth-page">
      <div className="auth-page__panel">
        <div className="auth-page__intro">
          <p className="section-kicker">
            {isLogin ? 'Member Login' : 'Create Account'}
          </p>
          <h1>{isLogin ? 'Login to your account' : 'Register a new account'}</h1>
          <p>
            {isLogin
              ? 'Access patient, provider, pharmacy, and operations tools through a standard sign-in screen.'
              : 'Create a demo account to explore the website structure and healthcare feature pages.'}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <label className="form-field">
              <span>Full name</span>
              <input
                autoComplete="name"
                name="fullName"
                placeholder="Enter your full name"
                required
                type="text"
              />
            </label>
          )}

          <label className="form-field">
            <span>Email address</span>
            <input
              autoComplete="email"
              name="email"
              placeholder="name@example.com"
              required
              type="email"
            />
          </label>

          <label className="form-field">
            <span>Password</span>
            <input
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              minLength={8}
              name="password"
              placeholder="Enter your password"
              required
              type="password"
            />
          </label>

          {!isLogin && (
            <>
              <label className="form-field">
                <span>Confirm password</span>
                <input
                  autoComplete="new-password"
                  minLength={8}
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  required
                  type="password"
                />
              </label>

              <label className="form-field">
                <span>Account type</span>
                <select defaultValue="patient" name="accountType">
                  <option value="patient">Patient</option>
                  <option value="provider">Provider</option>
                  <option value="pharmacy">Pharmacy</option>
                  <option value="admin">Hospital Admin</option>
                </select>
              </label>
            </>
          )}

          {isLogin && (
            <label className="form-checkbox">
              <input name="remember" type="checkbox" />
              <span>Remember me on this device</span>
            </label>
          )}

          <button className="button button--primary" type="submit">
            {isLogin ? 'Login' : 'Register'}
          </button>

          <p aria-live="polite" className="form-status">
            {statusMessage || 'This form is for frontend demonstration only.'}
          </p>
        </form>
      </div>
    </section>
  )
}
