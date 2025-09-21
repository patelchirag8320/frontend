import logo from './logo.svg';
import './App.css';
import {Navbar} from './component/Navbar/Navbar';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { darkTheme } from './Theme/DarkTheam';
import Home from './component/Home/Home';
import RestaurantDetail from './component/Restaurant/RestaurantDetail';
import Cart from './component/Cart/Cart';
import Profile from './component/Profile/Profile';
import { CustomerRoute } from './component/Routers/CustomerRoute';
import { useEffect } from 'react';
import { useSelector , useDispatch } from 'react-redux';
import { getUser } from './component/State/Authentication/Action.js';


function App() {
   const dispatch=useDispatch()
   const jwt = localStorage.getItem("jwt")
   const {auth} = useSelector(store=>store)
   
   useEffect(()=>{
dispatch(getUser(auth.jwt || jwt))
  },[auth.jwt])
  
  return (
    <>
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
         {/* <Navbar /> 
         <Home />  */}
       {/* <RestaurantDetail /> */}
          {/* <Cart/> */}
      
          {/* <Profile/>  */}
         <CustomerRoute />  
      </ThemeProvider>
    </>
  );
}

export default App;
