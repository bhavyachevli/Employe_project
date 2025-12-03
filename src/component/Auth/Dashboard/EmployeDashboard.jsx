import React from 'react'
import Header from './other/Header'
import TasklistNumber from './other/TasklistNumber'
import Tasklist from '../tasklist/Tasklist'

const EmployeDashboard = () => {
  return (
    <>
        <div className='p-10 h-screen w-screen'>
            <Header />
            <TasklistNumber />  
            <Tasklist />
        </div>
    </>
  )
}

export default EmployeDashboard
