import * as React from "react"
import { Link } from "gatsby"
import { useSiteMetadata } from "./helpers/use-site-metadata"

const NAV_LINKS = [
    { to: "/writings/", label: "Writing" },
    { to: "/projects/", label: "Projects" },
    { to: "/reading-list/", label: "Reading List" },
    { to: "/about/", label: "About" },
]

const SideNav = () => {
    const { author, socialLinks } = useSiteMetadata()

    return (
        <div id="mySidenav" className="sidenav">
            <div className="sidenav-section">
                <Link to="/" className="sidenav-home">
                    <img src="/eggtart.png" alt="" className="sidenav-logo" />
                    eggtart.dev
                </Link>
            </div>
            <hr className="sidenav-divider" />
            <div className="sidenav-bio">
                <p className="sidenav-bio-name">{author.name}</p>
                <p className="sidenav-bio-summary">{author.summary}</p>
            </div>
            <hr className="sidenav-divider" />
            {NAV_LINKS.map(({ to, label }) => (
                <Link key={to} to={to} activeClassName="active" partiallyActive>
                    {label}
                </Link>
            ))}
            <div className="sidenav-footer">
                <hr className="sidenav-divider" />
                <div className="sidenav-section sidenav-social">
                    {socialLinks.map(({ href, label, Icon }) => (
                        <a
                            key={href}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${label} (opens in a new tab)`}
                            title={label}
                        >
                            <Icon aria-hidden="true" />
                        </a>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default SideNav
