import * as React from 'react'
import { Outlet, useLocation, Link } from 'react-router-dom'
import {
  AppBar, Toolbar, Typography, IconButton, Box, Drawer, List, ListItemButton,
  ListItemIcon, ListItemText, Divider, Avatar, Tooltip, Badge, Switch
} from '@mui/material'
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Inventory2 as InventoryIcon,
  ShowChart as ShowChartIcon,
  PointOfSale as POSIcon,
  LocalShipping as SuppliersIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  Logout as LogoutIcon
} from '@mui/icons-material'
import useAuthStore from '../store/auth.js'
import useDataStore from '../store/data.js'

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
  { to: '/inventory', label: 'Inventário', icon: <InventoryIcon /> },
  { to: '/sales', label: 'Vendas', icon: <POSIcon /> },
  { to: '/suppliers', label: 'Fornecedores', icon: <SuppliersIcon /> },
  { to: '/analytics', label: 'Análises', icon: <ShowChartIcon /> },
  { to: '/settings', label: 'Definições', icon: <SettingsIcon /> },
]

export default function Layout() {
  const { pathname } = useLocation()
  const [open, setOpen] = React.useState(true)
  const logout = useAuthStore(s => s.logout)
  const user = useAuthStore(s => s.user)
  const toggleTheme = useAuthStore(s => s.toggleTheme)
  const themeMode = useAuthStore(s => s.themeMode)
  const lowStockCount = useDataStore(s => s.inventory.filter(i => i.quantity <= i.min).length)

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={() => setOpen(p => !p)}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Stock Pro {pathname !== '/' ? '— ' + pathname.replace('/', '') : ''}
          </Typography>
          <Tooltip title="Alertas de baixo stock">
            <IconButton color="inherit">
              <Badge badgeContent={lowStockCount} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>
          <Switch checked={themeMode === 'dark'} onChange={toggleTheme} />
          <Tooltip title={`Sair (${user?.email})`}>
            <IconButton color="inherit" onClick={logout}>
              <LogoutIcon />
            </IconButton>
          </Tooltip>
          <Avatar sx={{ ml: 1 }}>{user?.email?.[0]?.toUpperCase() || 'U'}</Avatar>
        </Toolbar>
      </AppBar>

      <Drawer variant="permanent" open={open} sx={{ width: open ? 240 : 72, flexShrink:0,
        '& .MuiDrawer-paper': { width: open ? 240 : 72, boxSizing: 'border-box' }}}>
        <Toolbar />
        <Divider />
        <List>
          {items.map(it => (
            <ListItemButton key={it.to} component={Link} to={it.to} selected={pathname===it.to}>
              <ListItemIcon>{it.icon}</ListItemIcon>
              <ListItemText primary={it.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box component="main" sx={{ flexGrow:1, p:3 }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  )
}
