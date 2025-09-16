'use client'

import { AdminNotificationProvider } from '@/context/AdminNotificationContext'
import React from 'react'

export default function layout({children}) {
  return (
    <div className='admin'>
        <AdminNotificationProvider>
            {children}
        </AdminNotificationProvider>
    </div>
  )
}
