import React from 'react'

const getImageUrl = (person) => {
  return (
    'https://i.imgur.com/' +
    person.imageId +
    's.jpg'
  )
}

export default getImageUrl
