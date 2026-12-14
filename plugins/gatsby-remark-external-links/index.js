// Local gatsby-transformer-remark plugin: markdown links to other sites
// (http/https) open in a new tab. Links within the site and #anchors are left
// alone.
const isExternal = url => /^https?:\/\//i.test(url)

const visitLinks = node => {
    if (node.type === `link` && isExternal(node.url)) {
        node.data = node.data || {}
        node.data.hProperties = {
            ...node.data.hProperties,
            target: `_blank`,
            rel: `noopener noreferrer`,
        }
    }
    node.children?.forEach(visitLinks)
}

module.exports = ({ markdownAST }) => {
    visitLinks(markdownAST)
    return markdownAST
}
