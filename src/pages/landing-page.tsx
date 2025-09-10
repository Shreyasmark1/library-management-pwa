import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { AppConstants } from "@/config/AppConstants";
import { useLicense } from "@/lib/context/license-context";
import { useState } from "react"
import { Navigate } from "react-router-dom";

export const LandingPage = () => {

    const [licenseNumber, setLicenseNumber] = useState<string | null>(null);

    const { setLicense, license } = useLicense();

    const onSubmit = () => {
        if (licenseNumber) {
            setLicense({ licenseNumber })
        }
    };

    if (license) return <Navigate to="/auth/login" />

    return (
        <div className="h-screen flex justify-center items-center bg-black">
            <div className="px-4 sm:px-6 lg:px-8 flex-1">
                <div className="flex justify-end mb-5"><ThemeToggle /></div>
                <div className="h-120 md:h-[80dvh] flex flex-col bg-[url('https://images.pexels.com/photos/990432/pexels-photo-990432.jpeg')] bg-cover bg-center bg-no-repeat rounded-2xl">
                    <div className="flex flex-col justify-center items-center h-full bg-zinc-800 opacity-75">
                        <div className="ps-5 pb-5 md:ps-10 md:pb-10">
                            <h1 className="text-xl md:text-3xl lg:text-5xl text-white">
                                Enter Your License Number
                            </h1>
                            <Input placeholder="License number" onChange={(e) => setLicenseNumber(e.target.value)} className="text-white mt-5" />
                            <Button className="mt-5" variant="outline" onClick={onSubmit}>Submit</Button>
                        </div>
                        <div className="text-white">
                            version: {AppConstants.appVersion}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}