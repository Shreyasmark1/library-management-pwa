
import { useUser } from "@/lib/context/user-context";
import { authRoutes, getRoleBasedRoutes, publicRoutes } from "./routes";
import { useRoutes, Navigate } from "react-router-dom";

const RouterEntry = () => {

    const { user } = useUser()

    const authRoutesWithProtection = user? []: authRoutes

    const routes = useRoutes([
        ...publicRoutes,
        ...authRoutesWithProtection,
        ...getRoleBasedRoutes(undefined),
        {
            path: "/*",
            element: <Navigate to={"/"}/>
        }
    ])

    return (
        <>
            {routes}
        </>
    );
}

export default RouterEntry;