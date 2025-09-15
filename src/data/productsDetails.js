import adidas from '../Productimages/adidas.png';
import Nike from '../Productimages/Nike.png';
import sparx from '../Productimages/sparx.png';
import crocs from '../Productimages/crocs.png';
import Reebok from '../Productimages/Reebok.png';
import redtape from '../Productimages/redtape.png';
import uspolo from '../Productimages/uspolo.png';
import NB from '../Productimages/NB.png';
import Puma from '../Productimages/puma.png';
import { v4 as uuid } from 'uuid';

const productsDetails = 
[
    {
        id:uuid(),
        productimage:adidas,
        productname:"Adidas",
        productprice:"10,000 /-",
        rating:5.0
    },
    {
        id:uuid(),
        productimage:Nike,
        productname:"Nike",
        productprice:"19,999 /-",
        rating:4.5

    },
    {
        id:uuid(),
        productimage:sparx,
        productname:"Sparx",
        productprice:"1000 /-",
        rating:4.0
    },
    {
        id:uuid(),
        productimage:crocs,
        productname:"Crocs",
        productprice:"5000 /-",
        rating:5.0
    },
    {
        id:uuid(),
        productimage:Reebok,
        productname:"Reebook",
        productprice:"2500 /-",
        rating:4.1
    },
    {
        id:uuid(),
        productimage:redtape,
        productname:"Redtape",
        productprice:"1500 /-",
        rating:4.0
    },
    {
        id:uuid(),
        productimage:uspolo,
        productname:"US polo",
        productprice:"4,500 /-",
        rating:4.7
    },
    {
        id:uuid(),
        productimage:NB,
        productname:"N B ",
        productprice:"30,000 /-",
        rating:5.0
    },
    {
        id:uuid(),
        productimage: Puma,
        productname:"Puma",
        productprice:" 7,000/-",
        rating:5.0
    }


];
export default productsDetails;