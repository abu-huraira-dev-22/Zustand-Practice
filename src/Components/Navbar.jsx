import React, { useEffect } from "react";
import useMyStore from "../store";

const Navbar = () => {
    const count = useMyStore((state)=>state.count)
    // const name = useMyStore(state=>state.name)
    const increment = useMyStore((state)=>state.increment)
    const capitalizeName = useMyStore((state)=>state.capitalizeName)

    useEffect(()=>{
        console.log('re render is happening')
    })

  return (
    <div>
      <p>{count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={capitalizeName}>Capitalize Name</button>
    </div>
  );
};

export default Navbar;
