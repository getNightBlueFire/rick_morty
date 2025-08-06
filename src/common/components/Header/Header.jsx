import logo from "../../../assets/img/logo.png"
import {NavLink} from "react-router";
import {AppConstant} from "../AppConstant.jsx";
import style from "./Header.module.css";

export const Header = () => {
    let routes = AppConstant
    return (<div className={style.container}>
        <NavLink to={routes.main.path}>
            <img className={style.logo} src={logo} alt="logotype"/>
        </NavLink>
        <NavLink className={({isActive}) => isActive? `${style.headerLink} ${style.activeHeaderLink}` : style.headerLink} to={routes.main.path}>{routes.main.title}</NavLink>
        <NavLink className={({isActive}) => isActive? `${style.headerLink} ${style.activeHeaderLink}` : style.headerLink} to={routes.characters.path}>{routes.characters.title}</NavLink>
        <NavLink className={({isActive}) => isActive? `${style.headerLink} ${style.activeHeaderLink}` : style.headerLink} to={routes.locations.path}>{routes.locations.title}</NavLink>
        <NavLink className={({isActive}) => isActive? `${style.headerLink} ${style.activeHeaderLink}` : style.headerLink} to={routes.episodes.path}>{routes.episodes.title}</NavLink>
    </div>)
}