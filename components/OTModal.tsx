
'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function OTModal({ ot, onClose }:{ ot:any, onClose: ()=>void }){
  const [hist, setHist] = useState<any[]>([])
  const [coment, setComent] = useState('')
  const [avance, setAvance] = useState<number>(ot.avance)

  async function load(){
    const { data } = await supabase.from('ot_history').select('*').eq('ot_id', ot.id).order('ts', { ascending: false })
    setHist(data||[])
  }

  useEffect(()=>{ load() },[])

  async function registrar(){
    // Si tienes la función RPC fn_registrar_avance, úsala.
    try{
      const { error } = await supabase.rpc('fn_registrar_avance', { p_ot_id: ot.id, p_nuevo_avance: avance, p_detalle: coment || null })
      if(error){ 
        // Si no existe RPC aún, inserta manual el historial y actualiza avance
        await supabase.from('ots').update({ avance }).eq('id', ot.id)
        await supabase.from('ot_history').insert({ ot_id: ot.id, tipo: 'Avance diario', detalle: coment || `Avance actualizado: ${avance}%` })
      }
    } finally {
      setComent('')
      await load()
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl p-4 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Historial de OT: {ot.numero}</h3>
          <button onClick={onClose}>✕</button>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          <div>
            <div className="text-sm text-gray-600">Estado actual</div>
            <div className="font-medium">{ot.estado}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Avance general</div>
            <div className="font-medium">{avance}%</div>
          </div>
        </div>

        <div className="space-y-3 max-h-72 overflow-auto border rounded p-3 bg-gray-50">
          {hist.map(item=> (
            <div key={item.id} className="border-l-4 pl-3 bg-white rounded py-2">
              <div className="text-xs text-gray-500">{new Date(item.ts).toLocaleString()}</div>
              <div className="font-medium">{item.tipo}</div>
              <div className="text-sm">{item.detalle}</div>
            </div>
          ))}
          {hist.length===0 && <div className="text-sm text-gray-500">Sin movimientos</div>}
        </div>

        <div className="grid md:grid-cols-4 gap-2">
          <input className="border rounded px-3 py-2 md:col-span-3" placeholder="Escribe un comentario o detalle" value={coment} onChange={e=>setComent(e.target.value)} />
          <input type="number" className="border rounded px-3 py-2" value={avance} onChange={e=>setAvance(parseInt(e.target.value||'0'))} />
          <button className="bg-blue-600 text-white rounded px-4 py-2" onClick={registrar}>Agregar</button>
        </div>
      </div>
    </div>
  )
}
