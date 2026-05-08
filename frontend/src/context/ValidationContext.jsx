import React, { createContext } from 'react';

export const ValidationContext = createContext();

export const ValidationProvider = ({ children }) => {
    const regexPatterns = {
        // ID: ID + 5 dígitos exactos
        id_poliza: /^ID\d{5}$/,
        // Matrícula: 4 números + 3 letras (B, C, D, F, G, H, J, K, L, M, N, P, R, S, T, V, W, X, Y, Z)
        matricula: /^\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$/
    };

    return (
        <ValidationContext.Provider value={regexPatterns}>
            {children}
        </ValidationContext.Provider>
    );
};