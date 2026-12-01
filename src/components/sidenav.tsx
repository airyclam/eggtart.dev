import * as React from "react"

const SideNav = () => {
    // Set these values by editing "siteMetadata" in gatsby-config.js

    return (
        <div id="mySidenav" className="sidenav">
            <a href="/writings">Writing</a>
            <a href="/projects">Projects</a>
            <a href="/reading-list">Reading List</a>
            <a href="/about">About</a>
        </div>
    )
}

export default SideNav
