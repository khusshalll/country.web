import getCountryData from "../api/Postapi";
import { useEffect, useState, useTransition } from "react";
import Countrycard from "../Components/UI/Countrycard";
import SplashCursor from "../Components/SplashCursor";
function Country (){

    const [isPending, startTransition] = useTransition();
    const [country , setCountry]= useState();


    useEffect(()=>{
        startTransition( async()=>{
          const res =  await getCountryData();
          setCountry(res.data)
        });
    },[]);

    if(isPending) {
        return <p> loading... </p>
    }
    return (<>

    <h1 Country ></h1>
    <section className="country-section">
      

      <ul className="grid grid-four-cols">
        {country?.map((curCountry, index) => {
          return <Countrycard country={curCountry} key={index} />;
        })}
      </ul>
    </section>
    <SplashCursor/>
    </>);
}
export default Country