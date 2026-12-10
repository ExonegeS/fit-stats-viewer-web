import { createContext, type ReactNode } from 'react'

interface AuthContextValue {}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {

 
  const value: AuthContextValue = {
    // isLoading,
    // isAuthenticated: session !== null,
    // account: session?.account ?? null,
    // activeTenant: session?.activeTenant ?? null,
    // activeMembership: session?.activeMembership ?? null,
    // memberships: session?.memberships ?? [],
    // realAccount: session?.realAccount ?? null,
    // realMembership: session?.realMembership ?? null,
    // login,
    // signUp,
    // logout,
    // switchTenant,
    // createTenant,
    // updateAccount,
    // changePassword,
    // updateOwnMembership,
    // acceptInvite,
    // refreshSession,
    // startImpersonation,
    // exitImpersonation,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}