
'use client'
import { useState } from 'react'
import AuthGate from '@/components/AuthGate'
import NavBar from '@/components/NavBar'
import OTTable, { OT } from '@/components/OTTable'
import OTModal from '@/components/OTModal'

export default function Ordenes(){
  const [selected, setSelected] = useState<OT|null>(null)
  return (
    <AuthGate>
      <NavBar />
      <main className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Órdenes de Trabajo</h1>
          <a className="bg-blue-600 text-white rounded px-4 py-2" href="/ordenes/nueva">Nueva OT</a>
        </div>
        <OTTable onOpen={(ot)=>setSelected(ot)} />
        {selected && <OTModal ot={selected} onClose={()=>setSelected(null)} />}
      </main>
    </AuthGate>
  )
}
