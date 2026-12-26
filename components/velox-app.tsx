'use client'

import { AnalyticsTab } from '@/components/analytics/analytics-tab'
import { BottomNav } from '@/components/bottom-nav'
import { LiveTab } from '@/components/live/live-tab'
import { ProModal } from '@/components/pro-modal'
import { StudioTab } from '@/components/studio/studio-tab'
import { TopBar } from '@/components/top/top-bar'
import { useApp, VeloxProvider } from '@/components/velox-provider'

function Screens() {
  const { tab } = useApp()
  return (
    <>
      <TopBar />
      <main>
        {/* Live stays mounted so the map instance survives tab switches. */}
        <div hidden={tab !== 'live'}>
          <LiveTab />
        </div>
        {tab === 'analytics' && <AnalyticsTab />}
        {tab === 'studio' && <StudioTab />}
      </main>
      <BottomNav />
      <ProModal />
    </>
  )
}

export function VeloxApp() {
  return (
    <VeloxProvider>
      <Screens />
    </VeloxProvider>
  )
}
