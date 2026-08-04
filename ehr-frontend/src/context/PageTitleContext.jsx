import { createContext, useContext, useState } from "react";

const PageTitleContext = createContext();

export const PagetitleProvide = ({ children }) => {
    const [title, setTitle] = useState("Dashboard");
    return (
        <PageTitleContext.Provider value={{ title, setTitle }}>
            {children}
        </PageTitleContext.Provider>

    );
};

export const usePageTitle = () => useContext(PageTitleContext)