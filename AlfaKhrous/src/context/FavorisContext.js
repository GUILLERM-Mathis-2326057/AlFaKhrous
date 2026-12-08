import { createContext, useContext, useState } from "react";

const FavorisContext = createContext();

export function FavorisProvider({ children }) {
    const [favoris, setFavoris] = useState([]);

    function mettreEnFavori(resto) {
        if (favoris.some((f) => f.code === resto.code)) {
            setFavoris(favoris.filter((f) => f.code !== resto.code));
        } else {
            setFavoris([...favoris, resto]);
        }
    }

    return (
        <FavorisContext.Provider value={{ favoris, mettreEnFavori }}>
            {children}
        </FavorisContext.Provider>
    );
}

export function useFavoris() {
    return useContext(FavorisContext);
}