export const AppConstant = Object.freeze({
    main: {
        path: "/",
        title: "Home",
        header: "The Rick and Morty"
    },
    locations: {
        path: "/locations",
        title: "Locations",
        header: "Location Page",
        call: "https://rickandmortyapi.com/api/location"
    },
    characters: {
        path: "/characters",
        pathById: "/characters/:id",
        title: "Characters",
        header: "Character Page",
        call: "https://rickandmortyapi.com/api/character",
    },
    episodes: {
        path: "/episodes",
        title: "Episodes",
        header: "Episode Page",
        call: "https://rickandmortyapi.com/api/episode"
    },
    residents: {
        path: "/residents",
        pathByIds: "/residents/",
        title: "Residents",
        header: "Resident Page",
    }
});