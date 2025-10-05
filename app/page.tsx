
'use client'
import AuthGate from '@/components/AuthGate'
import NavBar from '@/components/NavBar'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Page(){
  const [kpi, setKpi] = useState({ total:0, prog:0, urg:0, avg:0 })
  const [recientes, setRecientes] = useState<any[]>([])

  async function load(){
    const { data } = await supabase.from('ots').select('estado, prioridad, avance, numero, cliente').order('id', { ascending:false }).limit(5)
    const total = data?.length||0
    const prog = data?.filter(d=>d.estado==='En progreso').length||0
    const urg = data?.filter(d=>d.prioridad==='Urgente').length||0
    const avg = Math.round((data?.reduce((a,b)=>a+(b.avance||0),0) || 0) / (total||1))
    setKpi({ total, prog, urg, avg })
    setRecientes(data||[])
  }

  useEffect(()=>{ load() },[])

  return (
    <AuthGate>
      <NavBar />
      <main className="p-6 space-y-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="grid md:grid-cols-4 gap-4">
          {[
            ['Total OTs', kpi.total],
            ['En Progreso', kpi.prog],
            ['Urgentes', kpi.urg],
            ['Avance Promedio', kpi.avg + '%']
          ].map(([t,v])=> (
            <div key={t as string} className="border rounded-xl p-4">
              <div className="text-sm text-gray-600">{t}</div>
              <div className="text-2xl font-semibold">{v as any}</div>
            </div>
          ))}
        </div>

        <div className="border rounded-xl p-4">
          <div className="font-semibold mb-2">Órdenes Recientes</div>
          <ul className="text-sm space-y-1">
            {recientes.map(r=> <li key={r.numero}>{r.numero} — {r.cliente} — {r.estado} — {r.avance}%</li>)}
          </ul>
        </div>
      </main>
    </AuthGate>
  )
}
