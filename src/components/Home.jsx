import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { fetchBooks } from '../../axios/fetchAxios'
import { useNavigate } from 'react-router-dom'

const Loading = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-white">
      <div className="w-16 h-16 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
    </div>
  )
}

const Home = () => {
  const nav = useNavigate()

  const { data, error, isLoading } = useQuery({
    queryKey: ['books'],
    queryFn: fetchBooks
  })

  if (isLoading) return <Loading />
  if (error) return <div className="text-red-500 text-center mt-10">ERROR</div>

  return (
    <div className="grid grid-cols-7 gap-8 px-20 mt-10">
      {data.map((b) => (
        <img
          key={b.id}
          src={b.formats?.['image/jpeg']}
          alt={b.title}
          onClick={() => nav(`/about/${b.id}`)}
          className="h-60 rounded-2xl cursor-pointer hover:scale-105 transition-transform duration-300"
        />
      ))}
    </div>
  )
}

export default Home
