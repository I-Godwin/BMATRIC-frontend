import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      tempToken: null,
      registrationEmail: null,
      registrationData: null,
      currentUniversity: null,
      
      setTempToken: (token, email, data) => set({ 
        tempToken: token, 
        registrationEmail: email,
        registrationData: data
      }),
      
      setAuth: (access, refresh, user) => set({
        accessToken: access,
        refreshToken: refresh,
        user: user,
        isAuthenticated: true,
        currentUniversity: user.university,
        tempToken: null,
        registrationEmail: null,
        registrationData: null
      }),
      
      logout: () => set({
        user: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
        currentUniversity: null,
        tempToken: null,
        registrationEmail: null,
        registrationData: null
      }),
      
      updateUser: (userData) => set((state) => ({
        user: { ...state.user, ...userData }
      })),
      
      updateUniversity: (university) => set({
        currentUniversity: university
      })
    }),
    {
      name: 'bmatric-auth',
      getStorage: () => localStorage,
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        currentUniversity: state.currentUniversity,
      }),
    }
  )
)