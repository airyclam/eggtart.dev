import * as React from "react"

import Layout from "../components/layout"
import Seo from "../components/seo"
import PixelCarousel, {
    CarouselImagePreloads,
} from "../components/pixel-carousel"
import HomeIntro from "../components/home-intro"
import { PageProps } from "gatsby"

const LandingPage = ({ location }: PageProps) => {
    return (
        <Layout location={location}>
            <div className="home-layout">
                <HomeIntro />
                <PixelCarousel />
            </div>
        </Layout>
    )
}

export default LandingPage

/**
 * Head export to define metadata for the page
 *
 * See: https://www.gatsbyjs.com/docs/reference/built-in-components/gatsby-head/
 */
export const Head = () => (
    <Seo>
        <CarouselImagePreloads />
    </Seo>
)
