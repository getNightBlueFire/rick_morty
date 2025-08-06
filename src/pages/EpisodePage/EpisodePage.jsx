import {TitleComponent} from "../../common/components/TitleComponent/TitleComponent.jsx";
import {AppConstant} from "../../common/components/AppConstant.jsx";
import style from "./EpisodePage.module.css"
import {useEffect, useState} from "react";
import axios from "axios";
import {Link} from "react-router";

export const EpisodePage = () => {
    let routes = AppConstant;

    const [episodes, setEpisodes] = useState([]);
    const [info, setInfo] = useState({
        count: 0,
        pages: 0,
        next: null,
        prev: null
    });
    const [error, setError] = useState(null);

    const fetchData = (uri) => {
        axios.get(uri).then((res) => {
            setEpisodes(res.data.results);
            setInfo(res.data.info);
            setError(null);
        }).catch((error) => {
            setError(error.response.data.error);
        })
    }

    useEffect(() => {
        fetchData(routes.episodes.call)
    })


    const nextPageHandler = () => {
        fetchData(info.next);
    }
    const prevPageHandler = () => {
        fetchData(info.prev);
    }

    return (<div className={style.pageContainer}>
        <TitleComponent name={routes.episodes.header}/>
        {error && <div className="errorMessage">{error}</div>}
        {!error && episodes?.length > 0 && (
            <>
                {episodes.map((episode) => {
                    const ids = episode.characters.map((url) => Number(url.split('/').pop()));
                    const idString = ids.join(',');
                    return <>
                        <ul key={episode.id}>
                            <li>Эпизод: <b>{episode.episode}</b></li>
                            <li>Название эпизода: <b>{episode.name}</b></li>
                            <li>Дата выхода эпизода в эфир: <b>{episode.air_date}</b></li>
                            <li>Список персонажей, которые были замечены в эпизоде: <Link className={style.link}
                                to={routes.residents.path}
                                state={{idString, from:true, to: 'episodes'}}><b>{episode.characters.length}</b></Link></li>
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