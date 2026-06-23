import Logo from "../assets/logo"
import {Link} from 'react-router'
import {useSelector,useDispatch} from 'react-redux';
import { useEffect,useState} from "react";
import { User,Menu,X} from "lucide-react"
import UserMenu from "./UserMenu";
import {logoutUser} from "../authSlice"

function Header(){
  const dispatch=useDispatch();
  const {isAuthenticated,user,loading}=useSelector((state)=>state.auth);
  const [isopen,setisopen]=useState(false);

 const handleLogout = () => {
    dispatch(logoutUser());
  };

    return(
        <>
        <header className="w-full h-18 bg-indigo-950 flex items-center justify-between px-8 shadow-lg">
      
      {/* Logo + Brand */}
      <Logo></Logo>

      {/* Navigation */}
      <nav className="hidden lg:flex items-center gap-7 mr-11">
        <Link
          to="/"
          className="text-blue-400 hover:text-white transition duration-200"
        >
          Home
        </Link>
        <Link
          to="/problems"
          className="text-white hover:text-cyan-300 transition duration-200"
        >
          Problems
        </Link>

        <Link
          to="/roadmap"
          className="text-white  hover:text-cyan-300 transition duration-200"
        >
          Roadmap
        </Link>
        <UserMenu isAuthenticated={isAuthenticated}
        handleLogout={handleLogout} ></UserMenu>
        
          {/* { isAuthenticated ? <button onClick={()=>seticon(!icon)}><User className="text-white w-5 h-5" /></button>
          :
          <Link
          to="/login"
          className="px-4 py-2 text-white  bg-indigo-400 font-semibold rounded-md btn btn-outline btn-info 
  hover:shadow-[0_0_20px_rgba(59,130,246,0.7)]
  transition-shadow  duration-200"
        >
          Sign In
        </Link>
        
        } */}
      </nav>
      
            {/* Mobile view-port */}
        <button className="flex lg:hidden text-slate-300 hover:text-white" onClick={()=>setisopen(!isopen)}>
          { isopen ? <X className="h-6 w-6"></X>:<Menu className="h-6 w-6" ></Menu>}
        </button>
        {/* options */}
              {isopen && (
        <div className="flex lg:hidden  bg-indigo-950 border-t border-indigo-800">
          <div className="space-y-1 px-6 py-4">
            <Link to="/problems" className="block py-2 text-base font-medium text-slate-300 hover:text-indigo-400">
              Problems
            </Link>
            <Link to="/roadmap" className="block py-2 text-base font-medium text-slate-300 hover:text-indigo-400">
              Roadmap
            </Link>
            <Link to="/Home" className="block py-2 text-base font-medium text-slate-300 hover:text-indigo-400">
              Home
            </Link>
            <div className="mt-4 flex flex-col gap-2">
               { isAuthenticated ? <User className="text-white w-5 h-5" />
          :<Link
          to="/login"
          className="px-4 py-2 text-white  bg-indigo-400 font-semibold rounded-md btn btn-outline btn-info 
  hover:shadow-[0_0_20px_rgba(59,130,246,0.7)]
  transition-shadow  duration-200"
        >
          Sign In
        </Link>
        }
            </div>
          </div>
        </div>
      )}
      
    </header>
        </>
    )
  }

export default Header
