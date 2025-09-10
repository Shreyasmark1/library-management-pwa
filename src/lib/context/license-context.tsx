import { LocalStorageUtil } from "@/utils/local-storage-util";
import { createContext, useContext, useState, type PropsWithChildren } from "react";

export type License = {} 

type LicenseContextType = {
    license: License | null;
    expireLicense: () => void;
    setLicense: (license: License) => void;
};

const getLicenseFromLocalStorage = () => {
    const storedLicense = LocalStorageUtil.getItem("LICENSE");

    if (storedLicense) {
        try {
            return JSON.parse(storedLicense);
        } catch (error) {
            console.error('Failed to parse license data', error);
        }
    }

    return null;
}

const LicenseContext = createContext<LicenseContextType | undefined>(undefined);

export const LicenseProvider = ({ children }: PropsWithChildren) => {

    const [license, setLicensePrivate] = useState<License | null>(getLicenseFromLocalStorage());

    const setLicense = (license: License | null) => {
        setLicensePrivate(license)
        LocalStorageUtil.setItem("LICENSE", JSON.stringify(license));
    }

    const expireLicense = () => {
        setLicense(null);
        LocalStorageUtil.clear();
    };

    const value = {
        license,
        setLicense,
        expireLicense
    }

    return <LicenseContext.Provider value={ value }>
        { children }
        </LicenseContext.Provider>

}


export function useLicense() {
    const context = useContext(LicenseContext);
    if (context === undefined) {
        throw new Error('useLicense must be used within an LicenseProvider');
    }
    return context;
}