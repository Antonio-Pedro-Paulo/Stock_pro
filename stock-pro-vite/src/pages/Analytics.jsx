import * as React from 'react'
import { Grid, Paper, Typography } from '@mui/material'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts'
import useDataStore from '../store/data.js'

export default function Analytics() {
  const inv = useDataStore(s => s.inventory)
  const sales = useDataStore(s => s.sales)

  const byCategory = Object.values(inv.reduce((acc, cur)=>{
    acc[cur.category] = acc[cur.category] || { category: cur.category, qty:0 }
    acc[cur.category].qty += cur.quantity
    return acc
  }, {}))

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p:2, height: 360 }}>
          <Typography variant="h6" gutterBottom>Vendas por dia</Typography>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={sales}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" />
            </BarChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p:2, height: 360 }}>
          <Typography variant="h6" gutterBottom>Distribuição por categoria</Typography>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie data={byCategory} dataKey="qty" nameKey="category" outerRadius={120} label />
            </PieChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>
    </Grid>
  )
}
