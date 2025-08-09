import Sidebar from '@/components/admin/Layout/Sidebar'
import React from 'react'

import '../../globals.css'

export default function layout({ children }) {
    return (
        <div>
            <Sidebar />
            {children}
        </div>
    )
}