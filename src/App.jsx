import {HomePage} from "./pages/HomePage/HomePage.jsx";
import {EpisodePage} from "./pages/EpisodePage/EpisodePage.jsx";
import {CharacterPage} from "./pages/CharacterPage/CharacterPage.jsx";
import {LocationPage} from "./pages/LocationPage/LocationPage.jsx";
import {Header} from "./common/components/Header/Header.jsx";
import {Route, Routes} from "react-router";
import {Character} from "./pages/CharacterPage/Character/Character.jsx";
import {AppConstant} from "./common/components/AppConstant.jsx";
import {ResidentPage} from "./pages/ResidentPage/ResidentPage.jsx";

function App() {
  let routes = AppConstant
  return (<div>
    <Header/>
    <Routes>
      <Route path={routes.main.path} element={<HomePage/>}/>
      <Route path={routes.episodes.path} element={<EpisodePage/>}/>
      <Route path={routes.characters.path} element={<CharacterPage/>}/>
      <Route path={routes.locations.path} element={<LocationPage/>}/>
      <Route path={routes.characters.pathById} element={<Character/>}/>
      <Route path={routes.residents.path} element={<ResidentPage/>}/>
    </Routes>
  </div>)
}

export default App
