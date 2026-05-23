import React, { useEffect, useState } from 'react'
import axios from 'axios'

import { Route, Routes } from 'react-router-dom'

import Home from './Home'
import Login from './Page/Login'
import Register from './Page/Register'
import ProtectedRoute from './Comman/ProtectedRoute'
import Profile from './Page/Profile'
import Header from './Comman/Header'
import Postlisting from './Page/Postlisting'

export default function App() {

  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );

  const [data, SetData] = useState([]);

  useEffect(() => {

    if (token) {

      axios.get(
        "http://localhost:4000/api/auth/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

        .then((res) => {

          SetData(res.data.user.CheckEmail);

        })

        .catch((err) => {

          console.log(err);

          localStorage.removeItem("token");

          setToken("");

        });

    }

  }, [token]);

  return (

    <>
      <Header token={token} setToken={setToken} />

      <Routes>

        <Route
          path='/'
          element={
            <Home
              token={token}
              setToken={setToken}
              data={data}
            />
          }
        />

        <Route
          path='/login'
          element={
            <Login
              token={token}
              setToken={setToken}
            />
          }
        />

        <Route
          path='/register'
          element={<Register />}
        />

        <Route
        path='/post-listing'
        element={<Postlisting/>}
        />

        <Route
          path='/profile'
          element={
            <ProtectedRoute>
              <Profile Data={data} />
            </ProtectedRoute>
          }
        />

      </Routes>

    </>





  )

}