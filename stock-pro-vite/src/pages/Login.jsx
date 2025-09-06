import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import { Container, Box, Paper, Typography, TextField, Button, Stack } from '@mui/material'
import useAuthStore from '../store/auth.js'

export default function Login() {
  const [email, setEmail] = React.useState('admin@demo.com')
  const [password, setPassword] = React.useState('admin123')
  const [error, setError] = React.useState('')
  const login = useAuthStore(s => s.login)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await login(email, password)
    if (res.ok) navigate('/dashboard')
    else setError(res.error || 'Erro ao autenticar')
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper sx={{ p:4 }} elevation={6}>
        <Typography variant="h5" gutterBottom>Entrar</Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField label="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
            <TextField label="Palavra-passe" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
            {error && <Typography color="error">{error}</Typography>}
            <Button variant="contained" type="submit">Entrar</Button>
            <Typography variant="body2" color="text.secondary">
              Dica: usar <b>admin@demo.com</b> / <b>admin123</b> (mock)
            </Typography>
          </Stack>
        </Box>
      </Paper>
    </Container>
  )
}
