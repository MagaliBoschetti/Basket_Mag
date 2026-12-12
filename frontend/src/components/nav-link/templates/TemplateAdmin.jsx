import React from 'react'
import NavDashboard from '../../admin/NavDashboard'
import { Outlet } from 'react-router'

const TemplateAdmin = () => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <NavDashboard/>
      <main style={{ flex: 1, padding: '20px', overflow: 'auto', backgroundColor: '#f5f5f5' }}>
        <Outlet/>
      </main>
    </div>
  )
}

export default TemplateAdmin