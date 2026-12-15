import * as React from "react"
import { Link, PageProps } from "gatsby"
import { FaGithub } from "react-icons/fa"

import Layout from "../components/layout"
import Seo from "../components/seo"

interface Project {
    title: string
    description: string
    // Preview image in static/, referenced by URL (e.g. /projects/x.jpg).
    // Without one the card shows a plain placeholder.
    image?: string
    imageAlt?: string
    // GitHub repo URL, if the code is public
    repo?: string
    // Path of the writeup on this site, if there is one
    writeup?: string
}

const PROJECTS: Project[] = [
    // TODO: replace with a real project
    {
        title: "Project three",
        description: "something here",
    },
    {
        title: "eggtart.dev",
        description: "This website",
        image: "/projects/eggtart-dev.png",
        imageAlt: "The eggtart.dev homepage: dim sum on a rotating table",
        repo: "https://github.com/airyclam/eggtart.dev",
        writeup: "/writings/personal-site/",
    },
    {
        title: "Homelab",
        description: "Personal server running on an old repurposed laptop.",
        image: "/projects/homelab.jpg",
        imageAlt: "The old laptop running as a home server",
        writeup: "/writings/home-server/",
    },
]

const ProjectsPage = ({ location }: PageProps) => (
    <Layout location={location} title="Projects">
        <section className="projects">
            <h1>Projects</h1>

            <div className="project-grid">
                {PROJECTS.map(
                    ({
                        title,
                        description,
                        image,
                        imageAlt,
                        repo,
                        writeup,
                    }) => (
                        <article className="project-card" key={title}>
                            <div className="project-preview">
                                {image && (
                                    <img src={image} alt={imageAlt ?? ""} />
                                )}
                            </div>
                            <h2>
                                {writeup ? (
                                    <Link to={writeup}>{title}</Link>
                                ) : (
                                    title
                                )}
                            </h2>
                            <p className="project-description">{description}</p>
                            {repo && (
                                <ul className="project-links">
                                    <li>
                                        <a
                                            href={repo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <FaGithub aria-hidden="true" />
                                            GitHub
                                        </a>
                                    </li>
                                </ul>
                            )}
                        </article>
                    )
                )}
            </div>
        </section>
    </Layout>
)

export default ProjectsPage

export const Head = () => <Seo title="Projects" />
