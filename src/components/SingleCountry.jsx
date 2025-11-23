import React from 'react'
import { FaTrash } from "react-icons/fa";
import { Button } from 'react-bootstrap';
import { Card } from 'react-bootstrap';

const SingleCountry = (props) => {
    //console.log(props.country)

    return (

        <Card id={props.country.id} style={{ width: '20rem' }} className='border p-3 bg-dark text-light mb-3 me-3'>
            <Card.Img variant="top" src={props.country.flags.svg} alt={props.country.flags.alt} />
            <Card.Body>
                <Card.Title>{props.country.name.common}</Card.Title>
                <Card.Text>
                    Region: {props.country.region} <br />
                    Subregion: {props.country.subregion} <br />
                    Capital: {props.country.capital} <br />
                    Population: {props.country.population}
                </Card.Text>
                <div>
                    <Button 
                        variant="danger"
                        className='mb-2'
                        onClick={() => props.handleRemoveCountry(props.country.name.common)}>
                        <FaTrash />
                    </Button>
                </div>
            </Card.Body>
        </Card>
    )
}

export default SingleCountry