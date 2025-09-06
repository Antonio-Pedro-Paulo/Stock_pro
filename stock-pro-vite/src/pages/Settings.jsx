import * as React from 'react'
import { Paper, Typography, Button, Stack } from '@mui/material'
import useDataStore from '../store/data.js'

export default function Settings(){
  const clearAll = useDataStore(s => s.clearAll)
  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6" gutterBottom>Definições</Typography>
      <Stack direction="row" spacing={2}>
        <Button variant="outlined" onClick={clearAll}>Repor dados demo</Button>
      </Stack>
    </Paper>
  )
}
