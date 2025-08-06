import {NavLink} from "react-router";

export const Button = (props) => <NavLink className={"linkButton"} to={props.to}>{props.name}</NavLink>