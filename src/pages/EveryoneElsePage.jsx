import React from 'react'
import List from '../components/list/List'

const EveryoneElsePage = () => {
  return (
    <div >
      <h1>Everyone Else</h1>
      <List excludeProfession='chemist'/>
    </div>
  )
}

export default EveryoneElsePage
