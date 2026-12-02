import { Slot } from 'expo-router'
import { SplashBackground } from '@repo/app/ui/splash-background'

export default function AuthLayout() {
  return (
    <SplashBackground>
      <Slot />
    </SplashBackground>
  )
}
