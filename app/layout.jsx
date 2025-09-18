'use client'

import { ThemeProvider } from '@/components/User/Layout/ThemeProvider'
import { UserToast } from '@/components/UserToast'
import { UserNotificationProvider } from '@/context/UserNotificationContext'
import React from 'react'

export default function layout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <UserNotificationProvider>
                    <ThemeProvider
                        attribute="class"
                        defaultTheme="dark"
                        forcedTheme="dark"
                        enableSystem={false}
                        disableTransitionOnChange={false}
                    >
                        <UserToast />
                        {children}
                    </ThemeProvider>
                </UserNotificationProvider>
            </body>
        </html>
    )
}