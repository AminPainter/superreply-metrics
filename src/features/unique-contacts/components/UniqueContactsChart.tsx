'use client'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { ContactsByBusiness } from '../types'

interface Props {
  data: ContactsByBusiness[]
}

export function UniqueContactsChart({ data }: Props) {
  return (
    <div>
      <p className="text-muted-foreground text-xs mb-2">{data.length} businesses</p>
      <ResponsiveContainer width="100%" height={Math.max(120, data.length * 48 + 40)}>
        <BarChart data={data} layout="vertical" margin={{ top: 8, right: 24, bottom: 8, left: 24 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" allowDecimals={false} />
          <YAxis type="category" dataKey="businessId" width={100} />
          <Tooltip
            formatter={(value) => [`${value} contacts`, 'Unique']}
            labelFormatter={(label) => `Business ${label}`}
          />
          <Bar dataKey="uniqueContacts" fill="var(--color-chart-1)" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
