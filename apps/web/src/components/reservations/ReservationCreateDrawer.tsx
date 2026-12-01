import { useEffect, useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Textarea } from '../ui/textarea'
import { Select, SelectItem, SelectTrigger } from '../ui/select'
import { toast } from 'sonner'
import {
  useCreateReservationMutation,
  useGetPublicBookingSettingsQuery,
} from '../../services/reservationsApi'
import type { ReservationTable } from '../../types'
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog'
import { toDatetimeLocalValue } from '../../lib/consumerOrderingHours'

interface ReservationCreateDrawerProps {
  tables: ReservationTable[]
  branchId?: string
  onCreated?: () => void
}

const DEFAULT_DURATION = 90

export function ReservationCreateDrawer({
  tables,
  branchId,
  onCreated,
}: ReservationCreateDrawerProps) {
  const { t } = useTranslation('reservations')
  const fieldId = useId()
  const { data: bookingSettings } = useGetPublicBookingSettingsQuery()
  const turnMinutes =
    bookingSettings?.durationMinutes && bookingSettings.durationMinutes >= 30
      ? bookingSettings.durationMinutes
      : DEFAULT_DURATION
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    partySize: 2,
    scheduledAt: toDatetimeLocalValue(new Date()),
    durationMinutes: DEFAULT_DURATION,
    notes: '',
    occasion: '',
    allergies: '',
    bookingSource: 'staff' as 'staff' | 'walk_in',
    tableId: '',
  })

  const [createReservation, { isLoading }] = useCreateReservationMutation()

  useEffect(() => {
    if (!open) return
    setForm((prev) =>
      prev.durationMinutes === DEFAULT_DURATION ? { ...prev, durationMinutes: turnMinutes } : prev
    )
  }, [open, turnMinutes])

  const resetForm = () =>
    setForm({
      customerName: '',
      customerPhone: '',
      customerEmail: '',
      partySize: 2,
      scheduledAt: toDatetimeLocalValue(new Date()),
      durationMinutes: turnMinutes,
      notes: '',
      occasion: '',
      allergies: '',
      bookingSource: 'staff',
      tableId: '',
    })

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    try {
      await createReservation({
        customerName: form.customerName,
        customerPhone: form.customerPhone || undefined,
        customerEmail: form.customerEmail || undefined,
        partySize: Number(form.partySize),
        scheduledAt: new Date(form.scheduledAt).toISOString(),
        durationMinutes: Number(form.durationMinutes),
        branchId,
        notes: form.notes || undefined,
        occasion: form.occasion || undefined,
        allergies: form.allergies || undefined,
        bookingSource: form.bookingSource,
        tableIds: form.tableId ? [form.tableId] : [],
      }).unwrap()
      toast.success(t('createDrawer.toasts.created'))
      setOpen(false)
      resetForm()
      onCreated?.()
    } catch (error: any) {
      toast.error(
        error?.data?.error?.message || error?.data?.message || t('createDrawer.toasts.createFailed')
      )
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (next) {
          setForm((prev) => ({
            ...prev,
            durationMinutes: turnMinutes,
            scheduledAt: toDatetimeLocalValue(new Date()),
          }))
        }
      }}
    >
      <DialogTrigger asChild>
        <Button>{t('createDrawer.trigger')}</Button>
      </DialogTrigger>
      <DialogContent size="md" scroll="split">
        <DialogHeader className="shrink-0 border-b border-[var(--app-border)] px-4 pb-3 pt-4 pe-14 sm:px-6 sm:pt-5 sm:pe-14">
          <DialogTitle>{t('createDrawer.title')}</DialogTitle>
          <DialogDescription>{t('createDrawer.description')}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex min-h-0 flex-col" aria-busy={isLoading}>
          <DialogBody className="space-y-5">
            <fieldset className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
              <legend className="mb-2 text-xs font-semibold text-[var(--text-mid)]">
                {t('createDrawer.guestDetails')}
              </legend>
              <div className="space-y-1.5">
                <Label htmlFor={`${fieldId}-guest`}>{t('createDrawer.guestName')}</Label>
                <Input
                  id={`${fieldId}-guest`}
                  required
                  value={form.customerName}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, customerName: event.target.value }))
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor={`${fieldId}-phone`}>{t('createDrawer.contact')}</Label>
                <Input
                  id={`${fieldId}-phone`}
                  type="tel"
                  value={form.customerPhone}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, customerPhone: event.target.value }))
                  }
                  placeholder={t('createDrawer.contactPlaceholder')}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor={`${fieldId}-email`}>
                  {t('createDrawer.email', { defaultValue: 'Email' })}
                </Label>
                <Input
                  id={`${fieldId}-email`}
                  type="email"
                  value={form.customerEmail}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, customerEmail: event.target.value }))
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor={`${fieldId}-source`}>
                  {t('createDrawer.source', { defaultValue: 'Source' })}
                </Label>
                <Select
                  value={form.bookingSource}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      bookingSource: (event.target as HTMLInputElement).value as
                        | 'staff'
                        | 'walk_in',
                    }))
                  }
                >
                  <SelectTrigger id={`${fieldId}-source`}>
                    <option value="staff">
                      {t('createDrawer.sourceStaff', { defaultValue: 'Phone / staff' })}
                    </option>
                    <option value="walk_in">
                      {t('createDrawer.sourceWalkIn', { defaultValue: 'Walk-in' })}
                    </option>
                  </SelectTrigger>
                </Select>
              </div>
            </fieldset>
            <fieldset className="grid min-w-0 grid-cols-2 gap-3 border-t border-[var(--app-border)] pt-2">
              <legend className="pe-3 text-xs font-semibold text-[var(--text-mid)]">
                {t('createDrawer.serviceDetails')}
              </legend>
              <div className="space-y-1.5">
                <Label htmlFor={`${fieldId}-party`}>{t('createDrawer.partySize')}</Label>
                <Input
                  id={`${fieldId}-party`}
                  type="number"
                  min={1}
                  value={form.partySize}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, partySize: Number(event.target.value) }))
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor={`${fieldId}-duration`}>{t('createDrawer.duration')}</Label>
                <Input
                  id={`${fieldId}-duration`}
                  type="number"
                  min={30}
                  max={240}
                  value={form.durationMinutes}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, durationMinutes: Number(event.target.value) }))
                  }
                />
              </div>
              <div className="col-span-2 space-y-1.5 sm:col-span-1">
                <Label htmlFor={`${fieldId}-time`}>{t('createDrawer.startTime')}</Label>
                <Input
                  id={`${fieldId}-time`}
                  type="datetime-local"
                  required
                  value={form.scheduledAt}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, scheduledAt: event.target.value }))
                  }
                />
              </div>
              <div className="col-span-2 space-y-1.5 sm:col-span-1">
                <Label htmlFor={`${fieldId}-table`}>{t('createDrawer.preferredTable')}</Label>
                <Select
                  value={form.tableId}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      tableId: (event.target as HTMLInputElement).value,
                    }))
                  }
                >
                  <SelectTrigger id={`${fieldId}-table`} placeholder={t('createDrawer.autoAssign')}>
                    <option value="">{t('createDrawer.autoAssign')}</option>
                    {tables.map((table) => (
                      <SelectItem key={table.id} value={table.id}>
                        {t('createDrawer.tableOption', {
                          name: table.name,
                          capacity: table.capacity,
                        })}
                      </SelectItem>
                    ))}
                  </SelectTrigger>
                </Select>
              </div>
            </fieldset>
            <fieldset className="grid min-w-0 gap-3 border-t border-[var(--app-border)] pt-2 sm:grid-cols-2">
              <legend className="pe-3 text-xs font-semibold text-[var(--text-mid)]">
                {t('createDrawer.notes')}
              </legend>
              <div className="space-y-1.5">
                <Label htmlFor={`${fieldId}-occasion`}>
                  {t('createDrawer.occasion', { defaultValue: 'Occasion' })}
                </Label>
                <Input
                  id={`${fieldId}-occasion`}
                  value={form.occasion}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, occasion: event.target.value }))
                  }
                  placeholder={t('createDrawer.occasionPlaceholder', {
                    defaultValue: 'Birthday, anniversary…',
                  })}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor={`${fieldId}-allergies`}>
                  {t('createDrawer.allergies', { defaultValue: 'Allergies' })}
                </Label>
                <Input
                  id={`${fieldId}-allergies`}
                  value={form.allergies}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, allergies: event.target.value }))
                  }
                  placeholder={t('createDrawer.allergiesPlaceholder', {
                    defaultValue: 'Nuts, gluten…',
                  })}
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor={`${fieldId}-notes`} className="sr-only">
                  {t('createDrawer.notes')}
                </Label>
                <Textarea
                  id={`${fieldId}-notes`}
                  rows={3}
                  placeholder={t('createDrawer.notesPlaceholder')}
                  value={form.notes}
                  onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
                />
              </div>
            </fieldset>
          </DialogBody>
          <DialogFooter className="shrink-0 border-t border-[var(--app-border)] bg-[var(--app-bg-subtle)] px-4 py-3 sm:border-t sm:px-6 sm:pt-3">
            <Button variant="outline" type="button" onClick={() => setOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? t('createDrawer.booking') : t('createDrawer.confirm')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
