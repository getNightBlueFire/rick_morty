import {TitleComponent} from "../../common/components/TitleComponent/TitleComponent.jsx";
import {AppConstant} from "../../common/components/AppConstant.jsx";
import {useEffect, useState} from "react";
import axios from "axios";
import style from "./CharacterPage.module.css";
import {Link} from "react-router";

export const CharacterPage = () => {
    let routes = AppConstant;

    const [characters, setCharacters] = useState([]);
    const [info, setInfo] = useState({
        count: 0,
        pages: 0,
        next: null,
        prev: null
    });
    const [error, setError] = useState(null);

    const fetchData = (uri) => {
        axios.get(uri).then((res) => {
            setCharacters(res.data.results);
            setInfo(res.data.info);
            setError(null);
        }).catch((error) => {
            setError(error.response.data.error);
        })
    }

    useEffect(() => {
        fetchData(routes.characters.call)
    })


    const nextPageHandler = () => {
        fetchData(info.next);
    }
    const prevPageHandler = () => {
        fetchData(info.prev);
    }
    const searchHandler = (event) => {
        const value = event.currentTarget.value;
        const options = `?name=${value}`;
        fetchData(`${routes.characters.call}${options}`)
    }


    return (<div className={style.pageContainer}>
        <TitleComponent name={routes.characters.header}/>
        <input type="search" className={style.search} onChange={searchHandler} placeholder="Type something..."/>
        {error && <div className="errorMessage">{error}</div>}
        {!error && characters?.length > 0 && (
            <>
                {
                    <div className={style.characters}>
                        {characters.map((character) => {
                            return <>
                                <div key={character.id} className={style.character}>
                                    <Link to={`/characters/${character.id}`} className={style.characterLink}>
                                        {character.name}
                                    </Link>
                                    <img src={character.image} alt={`${character.name} avatar`}/>
                                </div>
                            </>
                        })}
                    </div>
                }
                <div className={style.buttonContainer}>
                    <button className="linkButton" disabled={info.prev === null} onClick={prevPageHandler}>Back</button>
                    <button className="linkButton" disabled={info.next === null} onClick={nextPageHandler}>Next</button>
                </div>
            </>
        )}
    </div>)

}