import React, {useState, useEffect} from 'react'
import useFetch from './customHook/useFetch'
import useFetchByAsync from './customHook/useFetchByAsync'
import SingleCountry from './SingleCountry';
import { v4 as uuidv4 } from 'uuid';

const CountryApp = () => {
    const url = "https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,subregion,languages";
    //const {data, error, isLoading} = useFetch(url)

    const {data, error, isLoading} = useFetchByAsync(url)
    const [countries, setCountries] = useState([])

    useEffect(() => {
        setCountries(data);
    }, [data]);

    //console.log(countries)

    const handleRemoveCountry = (name) => {
        console.log(name)
        const filteredData = countries.filter((country) => (
            country.name.common !== name
        ))
        setCountries(filteredData)
    }
    
    

  return (
    <>
        { isLoading && <p>Loading...</p> }
        { error && <p>{error}</p> }

        {
            Array.isArray(countries) ? (
                countries.map((country)=> (

                    <SingleCountry 
                        key={uuidv4()}
                        country={{ ...country, id: uuidv4() }}
                        handleRemoveCountry={handleRemoveCountry}
                    />

                ))
            ):(
                <p>No Data Found</p>
            )
        }
    </>
  )
}

export default CountryApp