
'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export default function NavBar(){
  const [email, setEmail] = useState<string>('')
  useEffect(()=>{(async()=>{
    const { data } = await supabase.auth.getUser();
    setEmail(data.user?.email || '')
  })()},[])

  const logout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  return (
    <nav className="flex items-center justify-between p-4 border-b bg-white sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <Link href="/" className="font-semibold">Sistema OT</Link>
        <Link href="/ordenes" className="text-sm text-gray-600 hover:text-gray-900">Órdenes</Link>
        <Link href="/ordenes/nueva" className="text-sm text-gray-600 hover:text-gray-900">Nueva OT</Link>
      </div>
      <div className="flex items-center gap-3 text-sm">
        {email && <span className="text-gray-600">{email}</span>}
        <button onClick={logout} className="bg-gray-900 text-white rounded px-3 py-1">Salir</button>
      </div>
    </nav>
  )
}
