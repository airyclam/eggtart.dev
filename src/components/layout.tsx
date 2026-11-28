import * as React from "react"
import { Link } from "gatsby"
import SideNav from "./sidenav"

interface LayoutProps {
    location: {
        pathname: string
    }
    title: string
    children: React.ReactNode
    showNav?: boolean
}

const Layout = ({ location, children }: LayoutProps) => {
    const isRootPath = location.pathname === "/"

    if (isRootPath) {
        return (
            <div className="global-wrapper home-page">
                <main className="home-content">{children}</main>
            </div>
        )
    }

    return (
        <div className="global-wrapper inner-page">
            <SideNav />
            <div className="main-content">
                <main>{children}</main>
            </div>
        </div>
    )
}

export default Layout
