import React from 'react'
import ChildComp from './ChildComp'

const page = async () => {
  const res =  await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5',{
    cache: "force-cache"
  });
  const data = await res.json()
  return (
    <div className='text-center '>
      <h2 className='text-2xl'>Fetch Data</h2>
    <ChildComp data={data}/>
    </div>
  )
}

export default page