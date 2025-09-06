import * as React from 'react'
import { Grid, Paper, Typography, Stack, Chip } from '@mui/material'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import useDataStore from '../store/data.js'

function Stat({ title, value, chip }) {
  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="body2" color="text.secondary">{title}</Typography>
      <Stack direction="row" alignItems="baseline" spacing={1}>
        <Typography variant="h5">{value}</Typography>
        {chip}
      </Stack>
    </Paper>
  )
}

export default function Dashboard() {
  const sales = useDataStore(s => s.sales)
  const inv = useDataStore(s => s.inventory)
  const low = inv.filter(i => i.quantity <= i.min).length
  const totalItems = inv.reduce((acc,i)=>acc+i.quantity,0)
  const stockValue = inv.reduce((acc,i)=>acc+i.quantity*i.price,0)

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={4}><Stat title="Itens em stock" value={totalItems} /></Grid>
      <Grid item xs={12} md={4}><Stat title="Valor do stock (Kz)" value={stockValue.toLocaleString()} /></Grid>
      <Grid item xs={12} md={4}><Stat title="Baixo stock" value={low} chip={<Chip color="error" size="small" label="Atenção" />} /></Grid>
      <Grid item xs={12}>
        <Paper sx={{ p:2, height: 360 }}>
          <Typography variant="h6" gutterBottom>Vendas (últimos 14 dias)</Typography>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={sales}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="amount" />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>
    </Grid>
  )
}
