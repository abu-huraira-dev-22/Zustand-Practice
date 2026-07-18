import { create } from "zustand";

const useMyStore = create((set,get)=>{
    return{
        count:1,
        name:"huraira",
        increment: ()=>{
           set((state )=>({
          count:state.count +1
           }))
        },
        capitalizeName: ()=>{
            return
            const {name}= get()
            set({
                name:name.charAt(0).toUpperCase() + name.slice(1)
            })
    }
}})

export default useMyStore