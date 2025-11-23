import React, {useEffect, useState, useRef} from 'react'

const useFetch = (url) => {
    console.log(url)
    const hasFetched = useRef(false)
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect( () => {
        if(!hasFetched.current){
            hasFetched.current = true

            fetch(url)
            .then((res) => {
                return res.json()
            })
            .then((data) => {
                setData(data)
                setIsLoading(false)
            })
            .catch((err) => {
                setError(err)
                setIsLoading(false)
            })
        }
    }, [url]);

    console.log('Data', data);

    return (
        {data, error, isLoading}
    )
}

export default useFetch