import {TitleComponent} from "../../common/components/TitleComponent/TitleComponent.jsx";
import {AppConstant} from "../../common/components/AppConstant.jsx";
import {useEffect, useState} from "react";
import axios from "axios";
import style from "./LocationPage.module.css";
import {Link} from "react-router";

export const LocationPage = () => {
    let routes = AppConstant;

    const [locations, setLocations] = useState([]);
    const [info, setInfo] = useState({
        count: 0,
        pages: 0,
        next: null,
        prev: null
    });
    const [error, setError] = useState(null);

    const fetchData = (uri) => {
        axios.get(uri).then((res) => {
            setLocations(res.data.results);
            setInfo(res.data.info);
            setError(null);
        }).catch((error) => {
            setError(error.response.data.error);
        })
    }
    const nextPageHandler = () => {
        fetchData(info.next);
    }
    const prevPageHandler = () => {
        fetchData(info.prev);
    }
    useEffect(() => {
        fetchData(routes.locations.call)
    })


    return (<div className={style.pageContainer}>
        <TitleComponent name={routes.locations.header}/>
        {error && <div className="errorMessage">{error}</div>}
        {!error && locations?.length > 0 && (
            <>
                    {locations.map((location) => {
                        const ids = location.residents.map((url) => Number(url.split('/').pop()));
                        const idString = ids.join(',');
                        return <>
                            <ul key={location.id}>
                                <li>Название локации: <b>{location.name}</b></li>
                                <li>Тип локации: <b>{location.type}</b></li>
                                <li>Измерение, в котором находится местоположение: <b>{location.dimension}</b></li>
                                <li>Количество персонажей, которых видели в данной локации: <Link className={style.link}
                                    to={routes.residents.path}
                                    state={{idString, from:true, to: 'locations'}}><b>{location.residents.length}</b></Link></li>
                            </ul>
                            <hr></hr>
                        </>
                    })}
                <div className={style.buttonContainer}>
                    <button className="linkButton" disabled={info.prev === null} onClick={prevPageHandler}>Back</button>
                    <button className="linkButton" disabled={info.next === null} onClick={nextPageHandler}>Next</button>
                </div>
            </>
        )}

    </div>)


}