import React from 'react'
import { v4 as uuidv4 } from 'uuid';
import Card from '../components/Card';

function Data(props) {
    return (
        <div className='grid lg:grid-cols-3 gap-3 max-w-7xl mx-auto mb-3 mt-2 sm:grid-cols-2 grid-cols-1 px-4'>
            {props.data.map((item) => {
                return item.urlToImage && (
                    <Card key={uuidv4()} publishedAt={item.publishedAt} img={item.urlToImage} title={item.title} source={item.source.name} url={item.url} />
                )
            })}
        </div>
    )
}

export default Data
