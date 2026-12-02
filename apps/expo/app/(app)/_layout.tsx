import { Tabs } from 'expo-router/tabs'

import { SplashBackground } from '@repo/app/features'
import MyTabBar from 'app/ui/tab-bar'

export default function Root() {
  return (
    <SplashBackground>
      <Tabs
        tabBar={MyTabBar}
        screenOptions={{ headerShown: false, tabBarShowLabel: false }}
        sceneContainerStyle={{ backgroundColor: 'transparent' }}
      >
        <Tabs.Screen name="home" />
        <Tabs.Screen name="settings" />
      </Tabs>
    </SplashBackground>
  )
}
