'use client'
import React from 'react'
import { Auth } from '@supabase/auth-ui-react'
import { superbase } from '@/lib/superbase/product'
import { ThemeSupa } from '@supabase/auth-ui-shared'

const Signin = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 text-black">
      <div className="w-[24%] bg-white border border-gray-300 rounded-md shadow-md p-8">
        <Auth
          supabaseClient={superbase}
          appearance={{
            theme: ThemeSupa,
            style: {
              button: {
                background: '#1c1703ff', // Amazon yellow
                color: '#000',
                borderRadius: '8px',
                fontWeight: '600',
                padding: '10px',
              },
              anchor: { color: '#2563eb', fontSize: '14px' }, // Blue links
              input: {
                border: '1px solid #9ca3af',
                borderRadius: '6px',
                padding: '10px',
              },
              label: { fontWeight: '500', marginBottom: '4px' },
            },
          }}
          theme="light"
        />
      </div>
    </div>
  )
}

export default Signin
