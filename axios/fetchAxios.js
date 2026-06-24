import axios from 'axios'
const fetchAxios = axios.create({
    baseURL: "https://gutendex.com/",
    headers: {
        "Content-Type": "application/json"
    }
})

export const fetchBooks = async () =>{
    console.log('nothing')
     const res = await fetchAxios.get('books')
     console.log('mb')
     return res.data.results
}

export const fetchBookById = async (id) => {
  const res = await fetchAxios.get(`books/${id}`)
  return res.data
}