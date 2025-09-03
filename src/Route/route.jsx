import React from 'react'
import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import Home from '../page/home/Home';
import AllPizza from '../page/pizza/AllPizza';
import {Provider} from 'react-redux'
import store from '../store'
import Cart from '../page/cart/Cart';
import Signup from '../components/Signup';

 
const router = createBrowserRouter([
    {
      path: "/",
      element:<App />,

      children : [
        {
            path : '/',
            element : <Home />
        },

        {
          path: "/allPizza",
         element: <AllPizza />
        },

        {
          path: "/cart",
         element: <Cart />
        }
      ]
    },
    {
      path : "/signup",
      element : <Signup />
    }
  ]);
export default router
