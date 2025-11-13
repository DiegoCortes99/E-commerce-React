import { Outlet } from "react-router"
import { CustomHeader } from "../components/CustomHeader"
import { CustomFoooter } from "../components/CustomFoooter"

export const ShopLayout = () => {
    return (
        <div className="min-h-screen bg-background">
            <CustomHeader/>
            <Outlet/>

            <CustomFoooter/>
        </div>
    )
}
