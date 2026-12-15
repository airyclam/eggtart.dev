// Local gatsby-transformer-remark plugin: turns Obsidian image embeds into
// regular markdown images. Must run before gatsby-remark-images, which then
// processes them like any other image.
//
//   ![[photo.png]]          full width
//   ![[photo.png|226]]      226px wide (a height, as in 226x100, is ignored)
//   ![[photo.png|alt|226]]  with alt text
//
// Paths are relative to the post's folder. Embeds of anything other than an
// image are left alone, and so is code.
const EMBED =
    /!\[\[([^[\]|]+\.(?:png|jpe?g|webp|avif|gif|svg))((?:\|[^[\]|]*)*)\]\]/gi

const toNodes = (path, options) => {
    const parts = options
        .split(`|`)
        .map(part => part.trim())
        .filter(Boolean)
    const size = /^(\d+)(?:x\d+)?$/.exec(parts[parts.length - 1])
    if (size) parts.pop()

    const image = {
        type: `image`,
        url: path.trim(),
        title: null,
        alt: parts.join(` `),
    }
    if (!size) return [image]

    return [
        {
            type: `html`,
            value: `<span style="display:block;max-width:${size[1]}px">`,
        },
        image,
        { type: `html`, value: `</span>` },
    ]
}

const splitText = node => {
    const nodes = []
    let end = 0
    for (const match of node.value.matchAll(EMBED)) {
        if (match.index > end) {
            nodes.push({
                type: `text`,
                value: node.value.slice(end, match.index),
            })
        }
        nodes.push(...toNodes(match[1], match[2]))
        end = match.index + match[0].length
    }
    if (end === 0) return [node]
    if (end < node.value.length) {
        nodes.push({ type: `text`, value: node.value.slice(end) })
    }
    return nodes
}

const replaceEmbeds = node => {
    if (!node.children) return
    node.children = node.children.flatMap(child =>
        child.type === `text` ? splitText(child) : [child]
    )
    node.children.forEach(replaceEmbeds)
}

module.exports = ({ markdownAST }) => {
    replaceEmbeds(markdownAST)
    return markdownAST
}
