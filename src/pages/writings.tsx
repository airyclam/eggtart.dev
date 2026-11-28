import * as React from "react"
import { graphql, Link, PageProps } from "gatsby"

import Layout from "../components/layout"
import Seo from "../components/seo"

type DataProps = {
    allMarkdownRemark: {
        nodes: {
            id: string
            fields: {
                slug: string
            }
            frontmatter: {
                title: string
                description: string
                date: string
            }
        }[]
    }
}

const WritingsPage = ({ data, location }: PageProps<DataProps>) => {
    const { nodes } = data.allMarkdownRemark

    return (
        <Layout location={location} title="Writings">
            <h1>Writings</h1>
            <div className="writings-list">
                {nodes.map(post => (
                    <Link
                        key={post.id}
                        to={post.fields.slug}
                        className="writing-item"
                    >
                        <h2>{post.frontmatter.title}</h2>
                        <p>{post.frontmatter.description}</p>
                        <time>{post.frontmatter.date}</time>
                    </Link>
                ))}
            </div>
        </Layout>
    )
}

export default WritingsPage

export const query = graphql`
    query WritingsPage {
        allMarkdownRemark(
            filter: { fileAbsolutePath: { regex: "/content/writings/" } }
            sort: { frontmatter: { date: DESC } }
        ) {
            nodes {
                id
                fields {
                    slug
                }
                frontmatter {
                    title
                    description
                    date(formatString: "MMMM DD, YYYY")
                }
            }
        }
    }
`

export const Head = () => <Seo title="Writings" />
