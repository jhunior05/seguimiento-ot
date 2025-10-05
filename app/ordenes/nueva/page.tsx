
'use client'
import { useForm } from 'react-hook-form'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import AuthGate from '@/components/AuthGate'
import NavBar from '@/components/NavBar'

type Form = { numero:string; cliente:string; descripcion:string; prioridad:string; fecha_entrega:string }

export default function Nueva(){
  const { register, handleSubmit } = useForm<Form>()
  const router = useRouter()

  async function onSubmit(values:Form){
    const { error } = await supabase.from('ots').insert({
      numero: values.numero,
      cliente: values.cliente,
      descripcion: values.descripcion,
      prioridad: values.prioridad,
      fecha_entrega: values.fecha_entrega || null
    })
    if(!error) router.push('/ordenes')
    else alert(error.message)
  }

  return (
    <AuthGate>
      <NavBar />
      <main className="p-6 space-y-4 max-w-xl">
        <h1 className="text-2xl font-bold">Nueva OT</h1>
        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
          <input className="border rounded px-3 py-2 w-full" placeholder="Número (p.ej. S2500164)" {...register('numero', { required:true })} />
          <input className="border rounded px-3 py-2 w-full" placeholder="Cliente" {...register('cliente')} />
          <textarea className="border rounded px-3 py-2 w-full" placeholder="Descripción" {...register('descripcion')} />
          <select className="border rounded px-3 py-2 w-full" {...register('prioridad')}>
            {['Baja','Media','Alta','Urgente'].map(p=> <option key={p}>{p}</option>)}
          </select>
          <input type="date" className="border rounded px-3 py-2 w-full" {...register('fecha_entrega')} />
          <button className="bg-blue-600 text-white rounded px-4 py-2">Crear</button>
        </form>
      </main>
    </AuthGate>
  )
}
