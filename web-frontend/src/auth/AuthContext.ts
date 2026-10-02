import { createContext, useContext } from 'react'

export type AuthContextValue = {
  loggedIn: boolean
  jwtToken?: string
  loginFunc: (email: string, password: string) => Promise<void>
}

export const unauthenticatedAuth: AuthContextValue = {
  loggedIn: false,
  loginFunc: async () => {},
}

export const AuthContext = createContext<AuthContextValue>(unauthenticatedAuth)

export function useAuth() {
  return useContext(AuthContext)
}
