import { createContext, useContext, useState, type PropsWithChildren } from "react";

type Register = {}

export type User = {
    _id: string,
    createdAt: string
} & Omit<Register, "confirmPassword" | "password">;

type UserContextType = {
    user: User | null;
    logout: () => void;
    setUser: (user: User) => void;
};

const getUserFromLocalStorage = () => {
    // const storedUser = LocalStorageUtil.getItem("USER");

    // if (storedUser) {
    //     try {
    //         return JSON.parse(storedUser);
    //     } catch (error) {
    //         console.error('Failed to parse user data', error);
    //     }
    // }

    return null;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: PropsWithChildren) => {

    const [user, setUserPrivate] = useState<User | null>(getUserFromLocalStorage());

    const setUser = (user: User | null) => {
        setUserPrivate(user)
        // LocalStorageUtil.setItem("USER", JSON.stringify(user));
    }

    const logout = () => {
        setUser(null);
        // LocalStorageUtil.clear();
    };

    const value = {
        user,
        logout,
        setUser
    }

    return <UserContext.Provider value={ value }>
        { children }
        </UserContext.Provider>

}


export function useUser() {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within an UserProvider');
    }
    return context;
}