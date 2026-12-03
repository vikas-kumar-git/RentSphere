export type PaymentStatus = 'Paid' | 'Partial' | 'Unpaid' | 'Advance'

export interface TenantRecord {
  id: string
  roomId?: string
  tenantName: string
  roomNo: string
  month: string
  fromDate: string
  toDate: string
  meterFrom: number
  meterTo: number
  units: number
  electricityRate: number
  bill: number
  rent: number
  total: number
  paid: number
  due: number
  status: PaymentStatus
}

export interface Room {
  id: string
  roomNo: string
  tenantName: string
}

export interface RentFormValues {
  tenantName: string
  roomNo: string
  month: string
  fromDate: string
  toDate: string
  meterFrom: string
  meterTo: string
  electricityRate: string
  rent: string
  paid: string
}

export interface SummaryMetric {
  label: string
  value: string
  tone?: 'neutral' | 'success' | 'warn' | 'danger'
}
