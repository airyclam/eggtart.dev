/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-config/
 */

// Single source for the site's title, description, author and social links.
// Components read it through useSiteMetadata (src/components/helpers).
const siteMetadata = {
    title: `eggtart.dev`,
    author: {
        name: `Eric Lam`,
        summary: `A curious generalist that likes to fiddle with things.`,
    },
    description: `Welcome to my little dim sum restaurant. Pull up a chair, give the table a spin and pick whatever looks good.`,
    siteUrl: `https://eggtart.dev`,
    social: {
        linkedin: `https://www.linkedin.com/in/lameric/`,
        github: `https://github.com/airyclam`,
    },
}

/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
    siteMetadata,
    plugins: [
        `gatsby-plugin-image`,
        {
            resolve: `gatsby-source-filesystem`,
            options: {
                path: `${__dirname}/content/writings`,
                name: `writings`,
            },
        },
        // Project preview images, processed by gatsby-plugin-image
        {
            resolve: `gatsby-source-filesystem`,
            options: {
                path: `${__dirname}/src/images/projects`,
                name: `projects`,
            },
        },
        {
            resolve: `gatsby-transformer-remark`,
            options: {
                plugins: [
                    // Renders ```mermaid blocks to inline SVG at build time
                    {
                        resolve: `gatsby-remark-mermaid`,
                        options: {
                            mermaidConfig: {
                                theme: `neutral`,
                            },
                        },
                    },
                    // Local plugin (plugins/): links to other sites open
                    // in a new tab
                    `gatsby-remark-external-links`,
                    // Local plugin (plugins/): Obsidian's ![[image.png|226]]
                    // embeds. Must come before gatsby-remark-images
                    `gatsby-remark-obsidian-images`,
                    {
                        resolve: `gatsby-remark-images`,
                        options: {
                            maxWidth: 630,
                        },
                    },
                    {
                        resolve: `gatsby-remark-responsive-iframe`,
                        options: {
                            wrapperStyle: `margin-bottom: 1.0725rem`,
                        },
                    },
                    `gatsby-remark-prismjs`,
                ],
            },
        },
        `gatsby-transformer-sharp`,
        `gatsby-plugin-sharp`,
        {
            resolve: `gatsby-plugin-feed`,
            options: {
                query: `
          {
            site {
              siteMetadata {
                title
                description
                siteUrl
                site_url: siteUrl
              }
            }
          }
        `,
                feeds: [
                    {
                        serialize: ({ query: { site, allMarkdownRemark } }) => {
                            return allMarkdownRemark.nodes.map(node => {
                                return Object.assign({}, node.frontmatter, {
                                    description: node.excerpt,
                                    date: node.frontmatter.date,
                                    url:
                                        site.siteMetadata.siteUrl +
                                        node.fields.slug,
                                    guid:
                                        site.siteMetadata.siteUrl +
                                        node.fields.slug,
                                    custom_elements: [
                                        { "content:encoded": node.html },
                                    ],
                                })
                            })
                        },
                        query: `{
              allMarkdownRemark(sort: {frontmatter: {date: DESC}}) {
                nodes {
                  excerpt
                  html
                  fields {
                    slug
                  }
                  frontmatter {
                    title
                    date
                  }
                }
              }
            }`,
                        output: "/rss.xml",
                        title: `${siteMetadata.title} RSS Feed`,
                    },
                ],
            },
        },
        {
            resolve: `gatsby-plugin-manifest`,
            options: {
                name: siteMetadata.title,
                short_name: siteMetadata.title,
                start_url: `/`,
                background_color: `#ffffff`,
                // This will impact how browsers show your PWA/website
                // https://css-tricks.com/meta-theme-color-and-trickery/
                // theme_color: `#663399`,
                display: `minimal-ui`,
                icon: `static/eggtart.png`, // This path is relative to the root of the site.
            },
        },
    ],
}
