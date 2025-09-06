import * as React from 'react'
import { Paper, Typography } from '@mui/material'
export default function Suppliers(){ 
  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6">Fornecedores</Typography>
      <Typography variant="body2" color="text.secondary">Página de exemplo — podes expandir com CRUD.</Typography>
    </Paper>
  )
}
