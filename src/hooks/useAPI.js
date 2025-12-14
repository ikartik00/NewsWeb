import { useEffect, useState } from "react";

export default function useAPI(title){
    const [data, setData] = useState([])
    const [loading, setloading] = useState(true)
    useEffect(()=>{
        setloading(true)
        fetch(`
        https://newsapi.org/v2/everything?q=${title}&from=2025-12-13&sortBy=popularity&apiKey=c7873534d870460da46e3565f4ee07b4`)
            .then((res)=>res.json())
            .then(data =>{
                setData(data.articles);
                setloading(false)
            })
            .catch(error => {
                setloading(false)
            })
        
    }, [title])
    return {data, loading}
}