import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  BarChart3,
  CalendarClock,
  CalendarDays,
  FileText,
  Megaphone,
  Palmtree,
  Users,
} from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import { RequirePermission } from '../components/RequirePermission'
import { PageHeader } from '../components/ui/page-header'
import { PageShell } from '../components/ui/page-shell'
import { LazyTabMount } from '../components/LazyTabMount'
import { StaffTabLoading, type StaffTabKey } from '../components/staff/staffShared'
import {
  LazyStaffAnnouncementsTab,
  LazyStaffDocumentsTab,
  LazyStaffPtoTab,
  LazyStaffReportsTab,
  LazyStaffScheduleTab,
  LazyStaffTeamTab,
  LazyStaffTodayTab,
} from '../components/staff/lazyStaffTabs'
import { ensureNamespace } from '../i18n'

export function StaffPage() {
  const { t } = useTranslation('staff')
  const [activeTab, setActiveTab] = useState<StaffTabKey>('today')
  const tabsRef = useRef<HTMLDivElement>(null)

  function openStaffTab(tab: StaffTabKey) {
    setActiveTab(tab)
    tabsRef.current?.querySelector<HTMLButtonElement>(`[data-staff-tab="${tab}"]`)?.focus()
  }

  useEffect(() => {
    void ensureNamespace('staff')
  }, [])

  return (
    <RequirePermission permission="STAFF_VIEW" title={t('page.permissionTitle')}>
      <PageShell data-testid="staff-page" className="overflow-x-hidden">
        <PageHeader title={t('page.title')} description={t('page.description')} />

        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as StaffTabKey)}
          className="space-y-4"
        >
          <TabsList
            ref={tabsRef}
            slidingIndicator
            aria-label={t('page.title')}
            className="justify-start"
          >
            <TabsTrigger
              value="today"
              data-staff-tab="today"
              className="gap-1.5 text-xs sm:text-sm"
            >
              <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="hidden sm:inline">{t('page.tabs.today')}</span>
              <span className="sm:hidden">{t('page.tabs.todayShort')}</span>
            </TabsTrigger>
            <TabsTrigger value="team" data-staff-tab="team" className="gap-1.5 text-xs sm:text-sm">
              <Users className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {t('page.tabs.team')}
            </TabsTrigger>
            <TabsTrigger
              value="schedule"
              data-staff-tab="schedule"
              className="gap-1.5 text-xs sm:text-sm"
            >
              <CalendarClock className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="hidden sm:inline">{t('page.tabs.schedule')}</span>
              <span className="sm:hidden">{t('page.tabs.scheduleShort')}</span>
            </TabsTrigger>
            <TabsTrigger value="pto" data-staff-tab="pto" className="gap-1.5 text-xs sm:text-sm">
              <Palmtree className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="hidden sm:inline">{t('page.tabs.pto')}</span>
              <span className="sm:hidden">{t('page.tabs.ptoShort')}</span>
            </TabsTrigger>
            <TabsTrigger
              value="announcements"
              data-staff-tab="announcements"
              className="gap-1.5 text-xs sm:text-sm"
            >
              <Megaphone className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="hidden md:inline">{t('page.tabs.announcements')}</span>
              <span className="md:hidden">{t('page.tabs.announcementsShort')}</span>
            </TabsTrigger>
            <TabsTrigger
              value="documents"
              data-staff-tab="documents"
              className="gap-1.5 text-xs sm:text-sm"
            >
              <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="hidden md:inline">{t('page.tabs.documents')}</span>
              <span className="md:hidden">{t('page.tabs.documentsShort')}</span>
            </TabsTrigger>
            <TabsTrigger
              value="reports"
              data-staff-tab="reports"
              className="gap-1.5 text-xs sm:text-sm"
            >
              <BarChart3 className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="hidden sm:inline">{t('page.tabs.reports')}</span>
              <span className="sm:hidden">{t('page.tabs.reportsShort')}</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="today" className="space-y-4">
            <LazyTabMount tab="today" selectedTab={activeTab} fallback={<StaffTabLoading />}>
              <LazyStaffTodayTab onTabChange={openStaffTab} />
            </LazyTabMount>
          </TabsContent>

          <TabsContent value="team" className="space-y-4">
            <LazyTabMount tab="team" selectedTab={activeTab} fallback={<StaffTabLoading />}>
              <LazyStaffTeamTab />
            </LazyTabMount>
          </TabsContent>

          <TabsContent value="schedule" className="space-y-4">
            <LazyTabMount tab="schedule" selectedTab={activeTab} fallback={<StaffTabLoading />}>
              <LazyStaffScheduleTab />
            </LazyTabMount>
          </TabsContent>

          <TabsContent value="pto" className="space-y-4">
            <LazyTabMount tab="pto" selectedTab={activeTab} fallback={<StaffTabLoading />}>
              <LazyStaffPtoTab />
            </LazyTabMount>
          </TabsContent>

          <TabsContent value="announcements" className="space-y-4">
            <LazyTabMount
              tab="announcements"
              selectedTab={activeTab}
              fallback={<StaffTabLoading />}
            >
              <LazyStaffAnnouncementsTab />
            </LazyTabMount>
          </TabsContent>

          <TabsContent value="documents" className="space-y-4">
            <LazyTabMount tab="documents" selectedTab={activeTab} fallback={<StaffTabLoading />}>
              <LazyStaffDocumentsTab />
            </LazyTabMount>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <LazyTabMount tab="reports" selectedTab={activeTab} fallback={<StaffTabLoading />}>
              <LazyStaffReportsTab />
            </LazyTabMount>
          </TabsContent>
        </Tabs>
      </PageShell>
    </RequirePermission>
  )
}

export default StaffPage
