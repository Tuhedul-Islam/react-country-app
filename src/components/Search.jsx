import React, {useState} from 'react'

const Search = () => {
    const [search, setSearch] = useState({
        search: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSearch({
            ...search,
            [name]: value
        });
    }

    console.log(search)

  return (
    <div>
        <input type="text" placeholder='Search' name='search' value={search.search} onChange={handleChange}/>
    </div>
  )
}

export default Search