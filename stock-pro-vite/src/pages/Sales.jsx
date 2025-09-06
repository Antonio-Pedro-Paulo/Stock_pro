import * as React from 'react'
import { Paper, Typography, Stack, TextField, Button } from '@mui/material'
import useDataStore from '../store/data.js'

export default function Sales() {
  const recordSale = useDataStore(s => s.recordSale)
  const [amount, setAmount] = React.useState(100000)

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6" gutterBottom>Registar Venda Rápida</Typography>
      <Stack direction={{ xs:'column', md:'row' }} spacing={2} alignItems="center">
        <TextField label="Valor (Kz)" type="number" value={amount} onChange={e=>setAmount(Number(e.target.value))} />
        <Button variant="contained" onClick={()=>recordSale(amount)}>Adicionar</Button>
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mt:2 }}>
        (Mock) Isto só adiciona um ponto na série de vendas do dashboard.
      </Typography>
    </Paper>
  )
}
