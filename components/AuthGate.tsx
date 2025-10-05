
'use client'
import { ReactNode, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function AuthGate({ children }: { children: ReactNode }){
  const router = useRouter()
  const [ready, setReady] = useState(false)

  useEffect(()=>{
    (async()=>{
      const { data: { session } } = await supabase.auth.getSession()
      if(!session){
        router.replace('/login')
      } else {
        setReady(true)
      }
    })()
  },[router])

  if(!ready) return <div className="p-6">Cargando…</div>
  return <>{children}</>
}
