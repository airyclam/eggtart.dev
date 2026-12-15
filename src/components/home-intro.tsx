import * as React from "react"
import { useSiteMetadata } from "./helpers/use-site-metadata"

const HomeIntro = () => {
    const { description, author, socialLinks } = useSiteMetadata()

    return (
        <aside className="home-intro">
            <h1>Lam's Kitchen</h1>
            <p className="home-intro-welcome">{description}</p>

            <hr className="home-intro-divider" />

            <div className="home-intro-bio">
                <p className="home-intro-bio-name">Your chef, {author.name}</p>
                <p className="home-intro-bio-summary">{author.summary}</p>
                <div className="home-intro-social">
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
        </aside>
    )
}

export default HomeIntro
