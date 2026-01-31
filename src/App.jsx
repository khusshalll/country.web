import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact";
import Country from "./pages/Country";
import {createBrowserRouter, RouterProvider}   from "react-router-dom"
import './App.css'
import {Applayout} from "./Components/UI/Applayout"
import ErrorPage from "./pages/Errorpage";
import Countrycard from "./Components/UI/Countrycard";

const router = createBrowserRouter([
  {
    path:'/',
    element:<Applayout/>,
    errorElement:<ErrorPage/>,
    children:[
      {
    path:'/',
    element:<Home/>,

  },
  {
    path:'/about',
    element:<About/>,

  },
  {
    path:'/country',
    element:<Country/>,

  },
  {
    path:'/contact',
    element:<Contact/>,

  },


  ]}]);


function App() {
  

  return (
   <RouterProvider router={router}>   
   
   </RouterProvider>
  )
}

export default App
