import * as React from 'react'
import {
  Paper, Typography, Stack, Button, TextField, Grid, Dialog, DialogTitle, DialogContent,
  DialogActions, MenuItem, Chip, IconButton, Tooltip
} from '@mui/material'
import { Save, Delete, Edit, UploadFile, Download } from '@mui/icons-material'
import useDataStore from '../store/data.js'
import { exportToCSV, fileToJSON } from '../utils/csv.js'

export default function Inventory() {
  const inv = useDataStore(s => s.inventory)
  const addItem = useDataStore(s => s.addItem)
  const updateItem = useDataStore(s => s.updateItem)
  const deleteItem = useDataStore(s => s.deleteItem)
  const importInventory = useDataStore(s => s.importInventory)

  const [q, setQ] = React.useState('')
  const [open, setOpen] = React.useState(false)
  const [form, setForm] = React.useState({ id:'', name:'', category:'', price:0, quantity:0, min:0 })
  const [editId, setEditId] = React.useState(null)

  const filtered = inv.filter(i =>
    [i.id, i.name, i.category].join(' ').toLowerCase().includes(q.toLowerCase())
  )

  const onSave = () => {
    if (!form.id || !form.name) return
    if (editId) updateItem(editId, form)
    else addItem(form)
    setOpen(false); setEditId(null); setForm({ id:'', name:'', category:'', price:0, quantity:0, min:0 })
  }

  const onImport = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const rows = await fileToJSON(file)
    const cleaned = rows.map(r => ({
      id: r.id || r.SKU || r.codigo,
      name: r.name || r.nome,
      category: r.category || r.categoria || '',
      price: Number(r.price || r.preco || 0),
      quantity: Number(r.quantity || r.qtd || 0),
      min: Number(r.min || r.minimo || 0)
    })).filter(r => r.id && r.name)
    importInventory(cleaned)
    e.target.value = ''
  }

  return (
    <Paper sx={{ p:2 }}>
      <Stack direction={{ xs:'column', md:'row' }} spacing={2} alignItems="center" justifyContent="space-between" mb={2}>
        <Typography variant="h6">Inventário</Typography>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<Download />} onClick={()=>exportToCSV(inv)}>Exportar CSV</Button>
          <Button component="label" variant="outlined" startIcon={<UploadFile />}>
            Importar CSV
            <input hidden type="file" accept=".csv" onChange={onImport} />
          </Button>
          <Button variant="contained" onClick={()=>setOpen(true)}>Novo Item</Button>
        </Stack>
      </Stack>

      <TextField fullWidth placeholder="Pesquisar por nome, categoria ou SKU..." value={q} onChange={e=>setQ(e.target.value)} sx={{ mb:2 }} />

      <Grid container spacing={2}>
        {filtered.map(i => (
          <Grid item xs={12} md={6} lg={4} key={i.id}>
            <Paper sx={{ p:2 }}>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="subtitle1">{i.name}</Typography>
                {i.quantity <= i.min && <Chip label="Baixo" color="error" size="small" />}
              </Stack>
              <Typography variant="body2" color="text.secondary">{i.id} · {i.category || 'Sem categoria'}</Typography>
              <Typography sx={{ mt:1 }}>Preço: Kz {i.price.toLocaleString()}</Typography>
              <Typography>Stock: {i.quantity} (mín. {i.min})</Typography>
              <Stack direction="row" spacing={1} sx={{ mt:1 }}>
                <Tooltip title="Editar">
                  <IconButton onClick={()=>{ setEditId(i.id); setForm(i); setOpen(true) }}><Edit /></IconButton>
                </Tooltip>
                <Tooltip title="Eliminar">
                  <IconButton color="error" onClick={()=>deleteItem(i.id)}><Delete /></IconButton>
                </Tooltip>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={()=>setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editId ? 'Editar Item' : 'Novo Item'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt:1 }}>
            <TextField label="SKU" value={form.id} onChange={e=>setForm({...form, id:e.target.value})} disabled={!!editId} />
            <TextField label="Nome" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
            <TextField label="Categoria" value={form.category} onChange={e=>setForm({...form, category:e.target.value})} select>
              {['Periféricos','Monitores','Computadores','Outros'].map(c=>(<MenuItem key={c} value={c}>{c}</MenuItem>))}
            </TextField>
            <TextField label="Preço (Kz)" type="number" value={form.price} onChange={e=>setForm({...form, price:Number(e.target.value)})} />
            <TextField label="Quantidade" type="number" value={form.quantity} onChange={e=>setForm({...form, quantity:Number(e.target.value)})} />
            <TextField label="Mínimo" type="number" value={form.min} onChange={e=>setForm({...form, min:Number(e.target.value)})} />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={()=>setOpen(false)}>Cancelar</Button>
          <Button variant="contained" startIcon={<Save />} onClick={onSave}>Guardar</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  )
}
