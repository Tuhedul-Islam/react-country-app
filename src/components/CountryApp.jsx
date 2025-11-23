import React, {useState, useEffect} from 'react'
import useFetch from './customHook/useFetch'
import useFetchByAsync from './customHook/useFetchByAsync'
import SingleCountry from './SingleCountry';
import { v4 as uuidv4 } from 'uuid';
import Search from './Search'
import Row from 'react-bootstrap/Row';

const CountryApp = () => {
    const url = "https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,subregion,languages";
    
    //const {data, error, isLoading} = useFetch(url)
    //Or use below Fetch
    const {data, error, isLoading} = useFetchByAsync(url)

    const [countries, setCountries] = useState([])
    const [filteredData, setfilteredData] = useState([])

    useEffect(() => {
        setCountries(data);
        setfilteredData(data);
    }, [data]);

    //console.log('filteredData: ', filteredData);
    

    const handleRemoveCountry = (name) => {
        const getDataAfterDelete = filteredData.filter((country) => (
            country.name.common !== name
        ))
        setfilteredData(getDataAfterDelete)
    }

    const handleSearch = (searchValue) => {
        const searchValueLowerCase = searchValue.toLowerCase();
        const searchData = countries.filter((country) => {
            const countryName = country.name.common.toLowerCase()
            return countryName.startsWith(searchValueLowerCase);
        })

        //console.log('searchData', searchData);
        setfilteredData(searchData)
    }
    
    

  return (
    <>
        <Row className="bg-dark text-white h-100 d-flex align-items-center justify-content-center pt-5">
            <Search handleSearch = {handleSearch} />
        </Row>
        
        <Row className="bg-dark text-white h-100 d-flex align-items-center justify-content-center pt-5">
            { isLoading && <p>Loading...</p> }
            { error && <p>{error}</p> }

            {
                Array.isArray(filteredData) ? (
                    filteredData.map((country)=> (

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
        </Row>
    </>
  )
}

export default CountryApp