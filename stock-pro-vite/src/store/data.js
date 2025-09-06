import { create } from 'zustand'
import { subDays } from 'date-fns'

const initialInventory = [
  { id: 'SKU-001', name: 'Teclado Mecânico', category: 'Periféricos', price: 25000, quantity: 12, min: 5 },
  { id: 'SKU-002', name: 'Rato Gamer', category: 'Periféricos', price: 15000, quantity: 4, min: 6 },
  { id: 'SKU-003', name: 'Monitor 24"', category: 'Monitores', price: 120000, quantity: 7, min: 3 },
]

const initialSales = Array.from({length: 14}).map((_,i)=>{
  const d = subDays(new Date(), 13 - i)
  return { date: d.toISOString().slice(0,10), amount: Math.round(200000 + Math.random()*400000) }
})

const persisted = JSON.parse(localStorage.getItem('data') || 'null')

const useDataStore = create((set, get) => ({
  inventory: persisted?.inventory || initialInventory,
  sales: persisted?.sales || initialSales,
  suppliers: persisted?.suppliers || [{ id:'SUP-01', name:'Tech Angola', contact:'+244 900 000 000' }],
  addItem: (item) => set(state => {
    const exists = state.inventory.some(i => i.id === item.id)
    if (exists) throw new Error('SKU já existe')
    const next = [...state.inventory, item]
    localStorage.setItem('data', JSON.stringify({ ...state, inventory: next }))
    return { inventory: next }
  }),
  updateItem: (id, patch) => set(state => {
    const next = state.inventory.map(i => i.id===id ? {...i, ...patch} : i)
    localStorage.setItem('data', JSON.stringify({ ...state, inventory: next }))
    return { inventory: next }
  }),
  deleteItem: (id) => set(state => {
    const next = state.inventory.filter(i => i.id !== id)
    localStorage.setItem('data', JSON.stringify({ ...state, inventory: next }))
    return { inventory: next }
  }),
  recordSale: (amount) => set(state => {
    const next = [...state.sales, { date: new Date().toISOString().slice(0,10), amount }].slice(-30)
    localStorage.setItem('data', JSON.stringify({ ...state, sales: next }))
    return { sales: next }
  }),
  importInventory: (items) => set(state => {
    const next = [...state.inventory, ...items]
    localStorage.setItem('data', JSON.stringify({ ...state, inventory: next }))
    return { inventory: next }
  }),
  clearAll: () => {
    const reset = { inventory: initialInventory, sales: initialSales, suppliers: [{ id:'SUP-01', name:'Tech Angola', contact:'+244 900 000 000' }] }
    localStorage.setItem('data', JSON.stringify(reset))
    return reset
  }
}))

export default useDataStore
