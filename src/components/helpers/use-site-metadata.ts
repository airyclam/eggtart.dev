import { graphql, useStaticQuery } from "gatsby"
import { IconType } from "react-icons"
import { FaGithub, FaLinkedin, FaRss } from "react-icons/fa6"

// Icons can't live in siteMetadata, so each social key maps to one here
const SOCIAL_ICONS: Record<string, { label: string; Icon: IconType }> = {
    linkedin: { label: "LinkedIn", Icon: FaLinkedin },
    github: { label: "GitHub", Icon: FaGithub },
}

interface SiteMetadataData {
    site: {
        siteMetadata: {
            title: string | null
            description: string | null
            siteUrl: string | null
            author: { name: string | null; summary: string | null } | null
            social: Record<string, string | null> | null
        }
    }
}

/**
 * siteMetadata from gatsby-config.js: the one place components read the
 * site title, description, author and social links from.
 */
export function useSiteMetadata() {
    const data = useStaticQuery<SiteMetadataData>(graphql`
        query SiteMetadataQuery {
            site {
                siteMetadata {
                    title
                    description
                    siteUrl
                    author {
                        name
                        summary
                    }
                    social {
                        linkedin
                        github
                    }
                }
            }
        }
    `)

    const { title, description, siteUrl, author, social } =
        data.site.siteMetadata

    const socialLinks = Object.entries(SOCIAL_ICONS).flatMap(
        ([key, { label, Icon }]) => {
            const href = social?.[key]
            return href ? [{ href, label, Icon }] : []
        }
    )

    // The feed is ours, not an external profile, so it comes from siteUrl
    // rather than siteMetadata.social. Path matches `output` for
    // gatsby-plugin-feed in gatsby-config.js.
    if (siteUrl) {
        socialLinks.push({
            href: `${siteUrl}/rss.xml`,
            label: "RSS",
            Icon: FaRss,
        })
    }

    return {
        title: title ?? "",
        description: description ?? "",
        author: {
            name: author?.name ?? "",
            summary: author?.summary ?? "",
        },
        socialLinks,
    }
}
