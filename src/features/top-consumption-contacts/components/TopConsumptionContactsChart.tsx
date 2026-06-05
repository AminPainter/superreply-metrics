'use client'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { TopConsumptionContact } from '../types'

interface Props {
  data: TopConsumptionContact[]
  topN?: number
}

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 4,
})

export function TopConsumptionContactsChart({ data, topN = 20 }: Props) {
  const top = data.slice(0, topN)
  const totalCost = data.reduce((acc, row) => acc + row.totalCost, 0)

  return (
    <div>
      <p className="text-muted-foreground text-xs mb-2">
        {data.length} contacts · showing top {top.length} · total {usd.format(totalCost)}
      </p>
      <ResponsiveContainer width="100%" height={Math.max(160, top.length * 32 + 40)}>
        <BarChart data={top} layout="vertical" margin={{ top: 8, right: 24, bottom: 8, left: 24 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" tickFormatter={(v: number) => usd.format(v)} />
          <YAxis type="category" dataKey="contactId" width={120} />
          <Tooltip
            formatter={(value) => [usd.format(Number(value)), 'Total cost']}
            labelFormatter={(label) => `Contact ${label}`}
          />
          <Bar dataKey="totalCost" fill="var(--color-chart-3)" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
