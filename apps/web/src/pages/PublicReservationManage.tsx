import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ensureNamespace } from '../i18n'
import { Button } from '../components/ui/button'
import { Label } from '../components/ui/label'
import { Input } from '../components/ui/input'
import { Textarea } from '../components/ui/textarea'
import { Badge } from '../components/ui/badge'
import { Skeleton } from '../components/ui/skeleton'
import { toast } from 'sonner'
import {
  useGetPublicReservationDetailsQuery,
  useGetPublicReservationAvailabilityQuery,
  useReschedulePublicReservationMutation,
  useCancelPublicReservationMutation,
  useSubmitPublicReservationReviewMutation,
} from '../services/api'
import { PublicPageLayout, PublicPanel } from '../components/public/PublicPageLayout'
import { ReservationTimeSlotGrid } from '../components/public/ReservationTimeSlotGrid'
import { localDateKey } from '../lib/invoiceBalance'
import { CalendarDays } from 'lucide-react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog'

function formatDateTime(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(
    new Date(iso)
  )
}

function extractApiError(error: unknown, fallback: string) {
  const err = error as { data?: { message?: string; error?: { message?: string } } }
  return err?.data?.message || err?.data?.error?.message || fallback
}

export function PublicReservationManage() {
  const { t, i18n } = useTranslation('reservations')
  const params = useParams<{ token: string }>()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const token = params.token ?? ''
  const waitlistAccepted = searchParams.get('waitlistAccepted') === 'true'

  useEffect(() => {
    void ensureNamespace('reservations')
  }, [])

  const { data, isLoading, refetch } = useGetPublicReservationDetailsQuery(token, { skip: !token })
  const reservation = data?.reservation
  const canReview = Boolean(data?.canReview)
  const existingReview = data?.review
  const showReview = searchParams.get('review') === '1' || canReview || Boolean(existingReview)

  const [overallRating, setOverallRating] = useState(5)
  const [foodRating, setFoodRating] = useState(5)
  const [serviceRating, setServiceRating] = useState(5)
  const [ambianceRating, setAmbianceRating] = useState(5)
  const [reviewComment, setReviewComment] = useState('')
  const [submitReview, { isLoading: submittingReview }] = useSubmitPublicReservationReviewMutation()

  const [rescheduleDate, setRescheduleDate] = useState(() => localDateKey())
  const [rescheduleSlot, setRescheduleSlot] = useState('')

  useEffect(() => {
    if (reservation?.scheduled_at) {
      setRescheduleDate(localDateKey(new Date(reservation.scheduled_at)))
    }
  }, [reservation?.scheduled_at])

  const partySize = reservation?.party_size ?? 2
  const { data: availability } = useGetPublicReservationAvailabilityQuery(
    {
      restaurantId: reservation?.restaurant_id ?? '',
      partySize,
      date: rescheduleDate,
      manageToken: token,
    },
    { skip: !reservation }
  )

  const [rescheduleReservation, { isLoading: rescheduling }] =
    useReschedulePublicReservationMutation()
  const [cancelReservation, { isLoading: cancelling }] = useCancelPublicReservationMutation()
  const [cancelOpen, setCancelOpen] = useState(false)

  const slots = useMemo(() => availability?.slots ?? [], [availability?.slots])

  if (!token) {
    return (
      <PublicPageLayout
        appearance="reservation"
        icon={<CalendarDays size={23} />}
        centered
        narrow
        title={t('manage.linkRequiredTitle')}
        subtitle={t('manage.linkRequiredSubtitle')}
      />
    )
  }

  if (isLoading) {
    return (
      <PublicPageLayout appearance="reservation" narrow title={t('manage.title')}>
        <Skeleton className="h-48 w-full rounded-xl" aria-busy="true" />
      </PublicPageLayout>
    )
  }

  if (!reservation) {
    return (
      <PublicPageLayout
        appearance="reservation"
        icon={<CalendarDays size={23} />}
        centered
        narrow
        title={t('manage.notFoundTitle')}
        subtitle={t('manage.notFoundSubtitle')}
      >
        <Button
          variant="outline"
          className="consumer-pressable w-full"
          onClick={() => navigate('/reserve')}
        >
          {t('manage.returnToBooking')}
        </Button>
      </PublicPageLayout>
    )
  }

  const handleReschedule = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!rescheduleSlot) {
      toast.error(t('manage.pickNewTime'))
      return
    }
    try {
      await rescheduleReservation({ token, scheduledAt: rescheduleSlot }).unwrap()
      toast.success(t('manage.rescheduled'))
      setRescheduleSlot('')
      refetch()
    } catch (error: unknown) {
      toast.error(extractApiError(error, t('manage.rescheduleFailed')))
    }
  }

  const handleCancel = async () => {
    try {
      await cancelReservation({ token }).unwrap()
      toast.success(t('manage.cancelled'))
      setCancelOpen(false)
      refetch()
    } catch (error: unknown) {
      toast.error(extractApiError(error, t('manage.cancelFailed')))
    }
  }

  const handleReview = async (event: React.FormEvent) => {
    event.preventDefault()
    try {
      await submitReview({
        token,
        overallRating,
        foodRating,
        serviceRating,
        ambianceRating,
        comment: reviewComment || undefined,
      }).unwrap()
      toast.success(t('manageReview.thanks'))
      refetch()
    } catch (error: unknown) {
      toast.error(extractApiError(error, t('manageReview.failed')))
    }
  }

  return (
    <PublicPageLayout
      appearance="reservation"
      icon={<CalendarDays size={23} />}
      wide
      title={t('manage.title')}
      subtitle={t('manage.subtitle')}
      className="pb-12"
    >
      {waitlistAccepted && (
        <div className="mx-auto mb-5 max-w-3xl rounded-xl border border-mint-light/40 bg-[var(--mint-pale)] px-4 py-3 text-sm text-[var(--mint)]">
          {t('manage.waitlistAcceptedBanner')}
        </div>
      )}

      <div className="grid w-full gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-start lg:gap-6">
        <PublicPanel title={t('manage.currentBooking')} className="rounded-2xl">
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-[var(--text-muted)]">{t('manage.status')}</dt>
              <dd className="mt-1">
                <Badge variant="outline" className="capitalize">
                  {t(`board.columns.${reservation.status}`, { defaultValue: reservation.status })}
                </Badge>
              </dd>
            </div>
            <div>
              <dt className="text-[var(--text-muted)]">{t('manage.when')}</dt>
              <dd className="mt-1 font-semibold text-[var(--text)]">
                {formatDateTime(reservation.scheduled_at, i18n.resolvedLanguage ?? i18n.language)}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--text-muted)]">{t('manage.guests')}</dt>
              <dd className="mt-1 font-semibold text-[var(--text)]">{reservation.party_size}</dd>
            </div>
            <div>
              <Label htmlFor="resNotes">{t('manage.specialNotes')}</Label>
              <Textarea
                id="resNotes"
                readOnly
                value={reservation.notes ?? ''}
                placeholder={t('manage.none')}
                className="mt-1.5 resize-none bg-[var(--brand-ultra)]"
              />
            </div>
          </dl>

          <div className="mt-5 flex flex-col gap-2">
            <Dialog
              open={cancelOpen}
              onOpenChange={(open) => {
                if (!cancelling) setCancelOpen(open)
              }}
            >
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="consumer-pressable min-h-11 w-full text-[var(--red)]"
                >
                  {t('manage.cancelReservation')}
                </Button>
              </DialogTrigger>
              <DialogContent size="sm">
                <DialogHeader>
                  <DialogTitle>{t('manage.cancelReservation')}</DialogTitle>
                  <DialogDescription>{t('manage.cancelConfirm')}</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline" disabled={cancelling}>
                      {t('manage.keepReservation')}
                    </Button>
                  </DialogClose>
                  <Button variant="destructive" disabled={cancelling} onClick={handleCancel}>
                    {cancelling ? t('manage.cancelling') : t('manage.cancelReservation')}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Button
              variant="outline"
              className="consumer-pressable w-full"
              onClick={() => navigate('/reserve')}
            >
              {t('manage.bookAnotherTable')}
            </Button>
          </div>
        </PublicPanel>

        <PublicPanel
          title={t('manage.rescheduleTitle')}
          description={t('manage.rescheduleDescription')}
          className="rounded-2xl"
        >
          <form className="space-y-4" onSubmit={handleReschedule}>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <Label htmlFor="rescheduleDate">{t('manage.date')}</Label>
                <Input
                  id="rescheduleDate"
                  type="date"
                  className="mt-1.5"
                  value={rescheduleDate}
                  onChange={(event) => {
                    setRescheduleDate(event.target.value)
                    setRescheduleSlot('')
                  }}
                  min={localDateKey()}
                />
              </div>
              <div>
                <Label htmlFor="guestCount">{t('manage.guests')}</Label>
                <Input id="guestCount" className="mt-1.5" value={reservation.party_size} disabled />
              </div>
            </div>

            <div className="space-y-2">
              <Label>{t('manage.availableTimes')}</Label>
              {slots.length === 0 ? (
                <p className="rounded-lg bg-[var(--brand-ultra)] px-3 py-2.5 text-sm text-[var(--text-muted)]">
                  {t('manage.noAvailability')}
                </p>
              ) : (
                <ReservationTimeSlotGrid
                  slots={slots}
                  selectedSlot={rescheduleSlot}
                  onSelect={setRescheduleSlot}
                  showCapacity
                />
              )}
            </div>

            <Button
              type="submit"
              className="consumer-pressable w-full bg-[var(--brand-solid)] hover:bg-[var(--brand-solid-hover)]"
              disabled={rescheduling || !rescheduleSlot}
            >
              {rescheduling ? t('manage.updating') : t('manage.confirmNewTime')}
            </Button>
          </form>
        </PublicPanel>
      </div>

      {showReview ? (
        <div className="mx-auto mt-5 w-full max-w-3xl">
          <PublicPanel title={t('manageReview.title')} description={t('manageReview.subtitle')}>
            {existingReview ? (
              <div className="space-y-2 text-sm">
                <p>{t('manageReview.already')}</p>
                <p className="font-semibold">
                  {t('manageReview.overall')}: {existingReview.overallRating}/5
                </p>
                {existingReview.comment ? <p>{existingReview.comment}</p> : null}
                {existingReview.staffReply ? (
                  <p className="rounded-lg bg-[var(--mint-pale)] px-3 py-2 text-[var(--mint)]">
                    <span className="font-semibold">{t('manageReview.staffReply')}: </span>
                    {existingReview.staffReply}
                  </p>
                ) : null}
              </div>
            ) : canReview ? (
              <form className="space-y-3" onSubmit={handleReview}>
                {(
                  [
                    ['overall', overallRating, setOverallRating, t('manageReview.overall')],
                    ['food', foodRating, setFoodRating, t('manageReview.food')],
                    ['service', serviceRating, setServiceRating, t('manageReview.service')],
                    ['ambiance', ambianceRating, setAmbianceRating, t('manageReview.ambiance')],
                  ] as const
                ).map(([key, value, setter, label]) => (
                  <div key={key}>
                    <Label htmlFor={`rating-${key}`}>{label}</Label>
                    <Input
                      id={`rating-${key}`}
                      type="number"
                      min={1}
                      max={5}
                      className="mt-1.5"
                      value={value}
                      onChange={(e) => setter(Number(e.target.value))}
                    />
                  </div>
                ))}
                <div>
                  <Label htmlFor="reviewComment">{t('manageReview.comment')}</Label>
                  <Textarea
                    id="reviewComment"
                    className="mt-1.5"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={submittingReview}>
                  {submittingReview ? t('manageReview.submitting') : t('manageReview.submit')}
                </Button>
              </form>
            ) : null}
          </PublicPanel>
        </div>
      ) : null}
    </PublicPageLayout>
  )
}

export default PublicReservationManage
