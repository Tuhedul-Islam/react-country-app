import React, { useEffect, useState, useRef } from 'react'

const useFetchByAsync = (url) => {
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)
    const [isLoading, setIsLoading] = useState(true)

    const hasFetched = useRef(false)

    const fetchData = async (url) => {
        if(hasFetched.current){
            return
        }
        hasFetched.current = true
        setIsLoading(true)
        try {
            const res = await fetch(url)
            const data = await res.json()
            setData(data)
            setIsLoading(false)
        }catch (error){
            setError(error.message)
            setIsLoading(false)
        }

    }

    useEffect( () => {
        fetchData(url)
    }, [url]);

    //console.log(data)

    return (
        {data, error, isLoading}
    )
}

export default useFetchByAsync