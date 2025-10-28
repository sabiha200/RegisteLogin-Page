import React from 'react'
import { Link } from 'react-router'

const Navigation = () => {
  return (
    <div>
      <Link className='bg-amber-500  p-3 cursor-pointer' to={"/signup"}>signup</Link>
      </div>
  )
}

export default Navigation