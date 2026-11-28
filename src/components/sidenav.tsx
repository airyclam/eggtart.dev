import * as React from "react"

const SideNav = () => {
    // Set these values by editing "siteMetadata" in gatsby-config.js

    return (
        <div id="mySidenav" className="sidenav">
            <a href="/">About</a>
            <a href="/writings">Writing</a>
            <a href="/projects">Projects</a>
            <a href="/contact">Contact</a>
        </div>
    )
}

export default SideNav
