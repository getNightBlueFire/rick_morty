import {TitleComponent} from "../../common/components/TitleComponent/TitleComponent.jsx";
import {AppConstant} from "../../common/components/AppConstant.jsx";
import {Link} from "react-router";
import {useEffect, useState} from "react";
import axios from "axios";
import style from "./ResidentPage.module.css";
import {Navigate, useLocation} from "react-router-dom";

export const ResidentPage = () => {
    let routes = AppConstant;
    const location = useLocation();

    let ToPage= location.state?.to;
    let backToPage = routes[ToPage].path
    const ids = location.state?.idString || [];

    const [characters, setCharacters] = useState([]);

    const [error, setError] = useState(null);

    const fetchData = (uri) => {
        if (ids.length === 0) {
            setError("List is empty");
            return;
        }
        axios.get(uri).then((res) => {
            if (Array.isArray(res.data)) {
                setCharacters(res.data);
            } else {
                setCharacters([res.data]);
            }
            setError(null);
        }).catch((error) => {
            setError(error.response.data.error || error.message);
        })
    }

    useEffect(() => {
        fetchData(`${routes.characters.call}/${ids}`)
    })

    if (!location.state?.from) {
        return <Navigate to="/" replace />;
    }
    return (<div className={style.pageContainer}>
        <TitleComponent name={routes.residents.header}/>
        {error &&
            <>
                <div className="errorMessage">{error}</div>
                <div className={style.buttonContainer}>
                    <button className={"linkButton"}><Link to={backToPage} className={style.characterLink}>Back</Link></button>
                </div>
            </>
        }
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
                    <button className={"linkButton"}><Link to={backToPage} className={style.characterLink}>Back</Link></button>
                </div>
            </>
        )}
    </div>)
}