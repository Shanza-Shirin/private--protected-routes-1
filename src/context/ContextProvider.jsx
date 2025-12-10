import { createContext } from "react";
import React from "react";

export const userContext = createContext();

const ContextProvider = ({ children }) => {
    const role = "login";        // make lowercase to match route checks
    const authenticated = true;

    return (
        <userContext.Provider value={{ role, authenticated }}>
            {children}
        </userContext.Provider>
    );
};

export default ContextProvider;
