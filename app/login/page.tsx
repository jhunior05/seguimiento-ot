
'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

const DEMOS = [
  { email: 'admin@test.com', pass: '12345678', label: 'Admin' },
  { email: 'supervisor@test.com', pass: '12345678', label: 'Supervisor' },
  { email: 'tecnico@test.com', pass: '12345678', label: 'Técnico' },
  { email: 'lector@test.com', pass: '12345678', label: 'Lector' },
]

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const signIn = async (e?:React.FormEvent) => {
    e?.preventDefault()
    setLoading(true); setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if(error){ setError(error.message); return }
    window.location.href = '/'
  }

  const quick = async (u:{email:string, pass:string}) => {
    setEmail(u.email); setPassword(u.pass)
    await signIn()
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow p-6 space-y-4">
        <h1 className="text-2xl font-bold">Ingresar</h1>
        <form onSubmit={signIn} className="space-y-3">
          <input className="border rounded px-3 py-2 w-full" placeholder="Correo" value={email} onChange={e=>setEmail(e.target.value)} />
          <input type="password" className="border rounded px-3 py-2 w-full" placeholder="Contraseña" value={password} onChange={e=>setPassword(e.target.value)} />
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <button className="bg-blue-600 text-white rounded px-4 py-2 w-full" disabled={loading}>{loading? 'Ingresando…':'Entrar'}</button>
        </form>

        <div className="text-xs text-gray-500">Modo demo</div>
        <div className="grid grid-cols-2 gap-2">
          {DEMOS.map(d=> (
            <button key={d.email} className="border rounded px-3 py-2" onClick={()=>quick(d)}>
              {d.label}
            </button>
          ))}
        </div>
      </div>
    </main>
  )
}
