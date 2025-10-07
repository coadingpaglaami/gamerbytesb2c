'use client'

import { AdminToast } from '@/components/AdminToast'
import { AdminNotificationProvider } from '@/context/AdminNotificationContext'
import React from 'react'

export default function AdminWrapper({children}) {
  return (
    <div className='admin'>
        <AdminNotificationProvider>
          <AdminToast />
            {children}
        </AdminNotificationProvider>
    </div>
  )
}
