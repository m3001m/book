import {create} from 'zustand';

 const useStoreBook = create((set) => ({
     book :{},
     save : (d) => set((state) => ({book : d}))
 }))

 export default useStoreBook