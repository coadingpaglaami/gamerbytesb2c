'use client'

import { useUserNotification } from '@/context/UserNotificationContext'
import React, { useEffect } from 'react'

export default function route() {
  const { showMessage } = useUserNotification()


  useEffect(() => {
    showMessage("error", "hello world")
  }, [])
  return (
    <div>route</div>
  )
}