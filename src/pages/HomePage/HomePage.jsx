import {TitleComponent} from "../../common/components/TitleComponent/TitleComponent.jsx";
import {Button} from "../../common/components/Button/Button.jsx";
import {AppConstant} from "../../common/components/AppConstant.jsx";
import style from "./HomePage.module.css";

export const HomePage = () => {
    let routes = AppConstant
    return <div className={style.mainWrapper}>
        <h1 className={style.title}>{routes.main.header}</h1>
        <div className={style.linkWrapper}>
            <Button to={routes.characters.path} name={routes.characters.title}/>
            <Button to={routes.locations.path} name={routes.locations.title}/>
            <Button to={routes.episodes.path} name={routes.episodes.title}/>
        </div>
    </div>

}