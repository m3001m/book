import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import { fetchBookById } from '../../axios/fetchAxios'

const Loading = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-white">
      <div className="w-16 h-16 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
    </div>
  )
}

const About = () => {
  const { id } = useParams()

  const { data: book, isLoading, error } = useQuery({
    queryKey: ['book', id],
    queryFn: () => fetchBookById(id),
  })

  if (isLoading) return <Loading />
  if (error) return <div className="text-red-500 text-center mt-10">ERROR</div>

  return (
    <div>
      <div className='flex gap-10 mx-52 mt-20'>
      <img src={book.formats?.['image/jpeg']} alt={book.title} className='w-96 inline-block'/>
       <div className='w-152 mt-10'>
         <h1 className='text-2xl font-bold mb-6'>{book.title}</h1>
         <span className='text-lg font-thin '>{book.summaries}</span>
         <p className='text-lg mt-6'>{book.subjects}</p>
       </div>
      </div>
    </div>
  )
}

export default About
