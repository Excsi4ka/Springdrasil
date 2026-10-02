import { Backdrop, CircularProgress } from '@mui/material'
import {useEffect, useState, type PropsWithChildren} from 'react'
import {AuthContext, type AuthContextValue} from './AuthContext'
import {csrf, login as loginRequest, type CsrfResponse, refresh} from './AuthApi'

const JWT_REFRESH_INTERVAL = 14 * 60 * 1000

export default function AuthProvider({ children }: PropsWithChildren) {
  const [accessToken, setAccessToken] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    const authenticate = async () => {

      try {
        const csrfResponse: CsrfResponse = await csrf()
        const response = await refresh(csrfResponse.csrfToken)
        setAccessToken(response.jwtToken)
      } catch {
        setAccessToken("")
      } finally {
        setLoading(false)
      }
    }

    void authenticate()

    const refreshTimer = window.setInterval(() => {
      void authenticate()
    }, JWT_REFRESH_INTERVAL)

    return () => {
      window.clearInterval(refreshTimer)
    }
  }, [])

  const login = async (email: string, password: string): Promise<void> => {
    const response = await loginRequest(email, password)
    setAccessToken(response.jwtToken)
  }

  const authContextValue: AuthContextValue = {
    loggedIn: accessToken ? true : false,
    jwtToken: accessToken,
    loginFunc: login,
  }

  return (
      <AuthContext.Provider value={authContextValue}>
        {loading ? (
            <Backdrop
                open
                sx={(theme) => ({
                  backgroundColor: theme.palette.background.default,
                  zIndex: theme.zIndex.drawer + 1,
                })}
            >
              <CircularProgress color="primary" aria-label="Checking authentication"/>
            </Backdrop>
        ) : children}
      </AuthContext.Provider>
  )
}
