import * as React from "react"
import { Link } from "gatsby"
import { FaGithub, FaLinkedin } from "react-icons/fa6"

const NAV_LINKS = [
    { to: "/writings/", label: "Writing" },
    { to: "/projects/", label: "Projects" },
    { to: "/reading-list/", label: "Reading List" },
    { to: "/about/", label: "About" },
]

const SOCIAL_LINKS = [
    {
        href: "https://www.linkedin.com/in/lameric/",
        label: "LinkedIn",
        Icon: FaLinkedin,
    },
    { href: "https://github.com/airyclam", label: "GitHub", Icon: FaGithub },
]

const SideNav = () => {
    return (
        <div id="mySidenav" className="sidenav">
            <div className="sidenav-section">
                <Link to="/">eggtart.dev</Link>
            </div>
            <hr className="sidenav-divider" />
            <div className="sidenav-bio">
                <p className="sidenav-bio-name">Eric Lam</p>
                <p className="sidenav-bio-summary">
                    A curious generalist that likes to fiddle with things.
                </p>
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
                    {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                        <a
                            key={href}
                            href={href}
                            aria-label={label}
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
