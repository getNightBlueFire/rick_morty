import {Link, useParams} from "react-router";
import {useEffect, useState} from "react";
import axios from "axios";
import {AppConstant} from "../../../common/components/AppConstant.jsx";
import style from "./Character.module.css"

export const Character = () => {
    const get = AppConstant;
    const {id} = useParams()
    let page = 'characters'
    let back = get[page].path;

    const [character, setCharacter] = useState(null);

    useEffect(() => {
        axios.get(`${get.characters.call}/${id}`).then((res) => {
            setCharacter(res.data)
        })
    })

    const getStatusClassName = (status) => {
        let characterStatus
        switch (status) {
            case "Alive":
                characterStatus = style.aliveStatus
                break

            case "Dead":
                characterStatus = style.deadStatus
                break

            case "unknown":
                characterStatus = style.unknownStatus
                break

            default:
                characterStatus = ""
        }

        return `${style.status} ${characterStatus}`
    }


    return (
        <div className="pageContainer">
            {character !== null && (
                <div className={style.container}>
                    <h1 className="pageTitle">{character.name}</h1>
                    <div className={style.content}>
                        <img className={style.img} src={character.image} alt="character" />
                        <div className={style.description}>
                            <div className={style.statusContainer}>
                                <div className={getStatusClassName(character.status)}></div>
                                <div>
                                    {character.status} - {character.species}
                                </div>
                            </div>
                            <div className={style.info}>
                                <p className={style.subTitle}>Last known location:</p>
                                <p className={style.subTitleResult}>{character.location.name}</p>
                            </div>
                            <div className={style.info}>
                                <p className={style.subTitle}>Episode count:</p>
                                <p className={style.subTitleResult}>{character.episode.length}</p>
                            </div>
                        </div>
                    </div>
                    <Link to={back} className={"linkButton"}>Go Back</Link>
                </div>
            )}
        </div>
    )
}