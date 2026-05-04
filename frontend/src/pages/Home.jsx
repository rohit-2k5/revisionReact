import "../styles/home.css";

import {useEffect } from 'react'

// skeleton loading from npm
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";


// import from redux 
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser } from '../features/users/userSlice';
import Navbar from "../component/Navbar";

function Home() {
    const dispatch = useDispatch();

    const {data, loading, error} =  useSelector((state) => state.users);
    

    useEffect(()=>{
        dispatch(fetchUser());
    }, [dispatch])


    if (error) return <p className="error">Error: {error}</p>;

    return (
        <div className="home-container">
            <h1 className="title">Users List</h1>

            <div className="users-grid">
                {
                    loading ? 
                        Array.from({ length: 6 }).map((_, i) => (
                              <div className="user-card" key={i}>
                                  <Skeleton width={120} height={20} />
                              </div>
                          ))
                        : data.length === 0
                        ? <h3>No Data found</h3>
                        : data.map((ele) => (
                              <div className="user-card" key={ele.id}>
                                  <p className="user-name">{ele.name}</p>
                              </div>
                          ))
                }
            </div>
        </div>
    ) 
}

export default Home