/**
 * Page <head> tags, defaulting to the title and description in siteMetadata
 */

import * as React from "react"
import { useSiteMetadata } from "./helpers/use-site-metadata"

type SeoProps = {
    // Omit on the homepage, where the tab shows just the site title
    title?: string
    description?: string
    children?: React.ReactNode // Or React.ReactNode for broader compatibility
}

const Seo = ({ title, description, children }: SeoProps) => {
    const site = useSiteMetadata()

    const pageTitle = title ? `${title} | ${site.title}` : site.title
    const metaDescription = description || site.description

    return (
        <>
            <title>{pageTitle}</title>
            <meta name="description" content={metaDescription} />
            <meta property="og:title" content={title || site.title} />
            <meta property="og:description" content={metaDescription} />
            <meta property="og:type" content="website" />
            {children}
        </>
    )
}

export default Seo
