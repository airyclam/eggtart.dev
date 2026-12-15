import * as React from "react"
import { graphql, Link, PageProps } from "gatsby"
import { GatsbyImage, getImage, IGatsbyImageData } from "gatsby-plugin-image"
import { FaGithub } from "react-icons/fa"

import Layout from "../components/layout"
import Seo from "../components/seo"

type Project = {
    title: string
    description: string
    image?: string // file name in src/images/projects/
    imageAlt?: string
    repo?: string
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
        image: "eggtart-dev.png",
        imageAlt: "The eggtart.dev homepage: dim sum on a rotating table",
        repo: "https://github.com/airyclam/eggtart.dev",
        writeup: "/writings/personal-site/",
    },
    {
        title: "Homelab",
        description: "Personal server running on an old repurposed laptop.",
        image: "homelab.jpg",
        imageAlt: "The old laptop running as a home server",
        writeup: "/writings/home-server/",
    },
]

type DataProps = {
    allFile: {
        nodes: {
            relativePath: string
            childImageSharp?: { gatsbyImageData: IGatsbyImageData }
        }[]
    }
}

const ProjectCard = ({
    project,
    image,
}: {
    project: Project
    image?: IGatsbyImageData
}) => (
    <article className="project-card">
        <div className="project-preview">
            {image && (
                <GatsbyImage image={image} alt={project.imageAlt ?? ""} />
            )}
        </div>
        <h2>
            {project.writeup ? (
                <Link to={project.writeup}>{project.title}</Link>
            ) : (
                project.title
            )}
        </h2>
        <p className="project-description">{project.description}</p>
        {project.repo && (
            <a
                className="project-repo"
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
            >
                <FaGithub aria-hidden="true" /> GitHub
            </a>
        )}
    </article>
)

const ProjectsPage = ({ data, location }: PageProps<DataProps>) => {
    const images = new Map(
        data.allFile.nodes.map(node => [node.relativePath, getImage(node)])
    )

    return (
        <Layout location={location} title="Projects">
            <h1>Projects</h1>
            <div className="project-grid">
                {PROJECTS.map(project => (
                    <ProjectCard
                        key={project.title}
                        project={project}
                        image={
                            project.image
                                ? images.get(project.image)
                                : undefined
                        }
                    />
                ))}
            </div>
        </Layout>
    )
}

export default ProjectsPage

export const Head = () => <Seo title="Projects" />

export const query = graphql`
    query {
        allFile(filter: { sourceInstanceName: { eq: "projects" } }) {
            nodes {
                relativePath
                childImageSharp {
                    gatsbyImageData(
                        width: 600
                        aspectRatio: 1.3333
                        placeholder: BLURRED
                        formats: [AUTO, WEBP, AVIF]
                    )
                }
            }
        }
    }
`
