import React from 'react'
import useAPI from '../hooks/useAPI';
import Card from '../components/Card';
import { v4 as uuidv4 } from 'uuid';
import Data from './Data';

function Technology() {
  const { data, loading } = useAPI("Technology")

   if (loading) {
    return <p className='text-3xl text-center mt-5 font-bold'>Loading......</p>
  }
  if(!data || data.length === 0){
    return <p className='text-3xl text-center mt-5 font-bold'>No News Available</p>
  }
  
    return (
        <Data data={data}/>
    )
  
}

export default Technology
