import {
    createContext,
    useContext,
    useState
} from "react";


const AuthContext =
    createContext(null);


export function AuthProvider({
    children
}) {

    const [user, setUser] =
        useState(() => {

            const storedUser =
                localStorage.getItem("user");

            return storedUser
                ? JSON.parse(storedUser)
                : null;

        });


    const [token, setToken] =
        useState(() =>
            localStorage.getItem("token")
        );

    const updateUser = (
        userData
    ) => {

        localStorage.setItem(
            "user",
            JSON.stringify(
                userData
            )
        );

        setUser(
            userData
        );

    };


    const login = (
        userData,
        authToken
    ) => {

        localStorage.setItem(
            "token",
            authToken
        );

        localStorage.setItem(
            "user",
            JSON.stringify(userData)
        );

        setToken(authToken);
        setUser(userData);
    };


    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);
    };


    const value = {

        user,
        token,

        isAuthenticated:
            Boolean(token),

        login,
        logout,
        updateUser

    };


    return (
        <AuthContext.Provider
            value={value}
        >
            {children}
        </AuthContext.Provider>
    );

}


export const useAuth = () => {

    return useContext(
        AuthContext
    );

};