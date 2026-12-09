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
                tags: string[] | null
            }
        }[]
    }
}

const tagHref = (tag: string | null) =>
    tag ? `/writings/?tag=${encodeURIComponent(tag)}` : "/writings/"

const WritingsPage = ({ data, location }: PageProps<DataProps>) => {
    const { nodes } = data.allMarkdownRemark

    // Read the tag after mount: the page is prerendered without a query
    // string, so reading it during render would mismatch on hydration.
    const [activeTag, setActiveTag] = React.useState<string | null>(null)
    React.useEffect(() => {
        setActiveTag(new URLSearchParams(location.search).get("tag"))
    }, [location.search])

    // Every tag with its post count, most used first, then alphabetical
    const tagCounts = new Map<string, number>()
    nodes.forEach(post =>
        (post.frontmatter.tags ?? []).forEach(tag =>
            tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1)
        )
    )
    const allTags = [...tagCounts.entries()].sort(
        ([a, countA], [b, countB]) => countB - countA || a.localeCompare(b)
    )

    const posts = activeTag
        ? nodes.filter(post => post.frontmatter.tags?.includes(activeTag))
        : nodes

    return (
        <Layout location={location} title="Writings">
            <h1>Writings</h1>
            {allTags.length > 0 && (
                <nav className="tag-filter" aria-label="Filter by tag">
                    <Link
                        to={tagHref(null)}
                        className="tag"
                        aria-current={activeTag ? undefined : "page"}
                    >
                        All
                    </Link>
                    {allTags.map(([tag, count]) => (
                        <Link
                            key={tag}
                            to={tagHref(tag === activeTag ? null : tag)}
                            className="tag"
                            aria-current={
                                tag === activeTag ? "page" : undefined
                            }
                        >
                            {tag} <span className="tag-count">{count}</span>
                        </Link>
                    ))}
                </nav>
            )}
            <div className="writings-list">
                {posts.map(post => (
                    <article key={post.id} className="writing-item">
                        <h2>
                            <Link to={post.fields.slug}>
                                {post.frontmatter.title}
                            </Link>
                        </h2>
                        <p>{post.frontmatter.description}</p>
                        <time>{post.frontmatter.date}</time>
                        {post.frontmatter.tags?.length ? (
                            <ul className="tag-list">
                                {post.frontmatter.tags.map(tag => (
                                    <li key={tag}>
                                        <Link
                                            to={tagHref(
                                                tag === activeTag ? null : tag
                                            )}
                                            className="tag"
                                            aria-current={
                                                tag === activeTag
                                                    ? "page"
                                                    : undefined
                                            }
                                        >
                                            {tag}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        ) : null}
                    </article>
                ))}
                {posts.length === 0 && (
                    <p>
                        No writings tagged “{activeTag}”.{" "}
                        <Link to={tagHref(null)}>Show all</Link>
                    </p>
                )}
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
                    tags
                }
            }
        }
    }
`

export const Head = () => <Seo title="Writings" />
