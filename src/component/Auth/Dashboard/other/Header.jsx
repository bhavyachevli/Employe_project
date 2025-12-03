import React from 'react'

const Header = () => {
  return (
    <>
        <div className='flex flex-row items-end justify-between'>
            <h1 className='text-xl'>Hello!! <br /> <span className='text-2xl'>Bhavya 👋</span></h1>
            <button class="logOut">log Out</button>
        </div>
    </>
  )
}

export default Header
