
'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { format } from 'date-fns'

export type OT = {
  id: number; numero: string; cliente: string; estado: string; prioridad: string;
  responsable?: string | null; avance: number; fecha_entrega: string | null;
}

export default function OTTable({ onOpen }: { onOpen: (ot: OT)=>void }){
  const [data, setData] = useState<OT[]>([])
  const [q, setQ] = useState('')
  const [estado, setEstado] = useState('Todos')
  const [prioridad, setPrioridad] = useState('Todos')

  async function load(){
    let query = supabase.from('ots').select('id, numero, cliente, estado, prioridad, avance, fecha_entrega')
    if(q) query = query.ilike('numero', f"%{q}%")
    if(estado !== 'Todos') query = query.eq('estado', estado)
    if(prioridad !== 'Todos') query = query.eq('prioridad', prioridad)
    const { data, error } = await query.order('fecha_entrega', { ascending: true })
    if(!error && data) setData(data as any)
  }

  useEffect(()=>{ load() }, [q, estado, prioridad])

  return (
    <div className="space-y-3">
      <div className="grid gap-2 md:grid-cols-4">
        <input className="border rounded px-3 py-2" placeholder="Buscar por OT o cliente" value={q} onChange={e=>setQ(e.target.value)} />
        <select className="border rounded px-3 py-2" value={estado} onChange={e=>setEstado(e.target.value)}>
          {['Todos','Pendiente','En progreso','Completada','Cancelada'].map(s=> <option key={s}>{s}</option>)}
        </select>
        <select className="border rounded px-3 py-2" value={prioridad} onChange={e=>setPrioridad(e.target.value)}>
          {['Todos','Baja','Media','Alta','Urgente'].map(s=> <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="overflow-x-auto border rounded">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-2 text-left">OT</th>
              <th className="p-2 text-left">Cliente</th>
              <th className="p-2">Estado</th>
              <th className="p-2">Prioridad</th>
              <th className="p-2">Avance</th>
              <th className="p-2">F. Entrega</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {data.map(ot=> (
              <tr key={ot.id} className="border-t">
                <td className="p-2 font-semibold">{ot.numero}</td>
                <td className="p-2">{ot.cliente}</td>
                <td className="p-2">
                  <span className={`px-2 py-1 rounded text-xs ${ot.estado==='En progreso'?'bg-blue-100':'bg-gray-100'}`}>{ot.estado}</span>
                </td>
                <td className="p-2">
                  <span className={`px-2 py-1 rounded text-xs ${ot.prioridad==='Urgente'?'bg-red-100':'bg-yellow-100'}`}>{ot.prioridad}</span>
                </td>
                <td className="p-2">{ot.avance}%</td>
                <td className="p-2">{ot.fecha_entrega ? format(new Date(ot.fecha_entrega), 'yyyy-MM-dd') : '-'}</td>
                <td className="p-2">
                  <button className="text-blue-600 underline" onClick={()=>onOpen(ot)}>Ver</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
