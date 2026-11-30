import nextra from 'nextra'

// https://github.com/shuding/nextra/pull/562
// https://github.com/mike-lischke/vscode-antlr4/blob/master/syntaxes/antlr.json
import antlrGrammar from './antlr/antlr.tmLanguage.json' with { type: 'json' };
const antlr = {
    ...antlrGrammar,
    name: 'antlr',
    scopeName: 'source.antlr',
}
import { bundledLanguages, createHighlighter } from 'shiki';
const rehypePrettyCodeOptions = {
    // Replaces Nextra's default, which misses blank lines in code blocks without a
    // language (they contain an empty token), so those lines collapse to zero height
    onVisitLine(node) {
        const isBlank = node.children.every(token => !token.children?.some(text => text.value));
        if (isBlank) {
            node.children = [{ type: 'text', value: ' ' }];
        }
        delete node.properties['data-line'];
    },
    getHighlighter: options => {
        return createHighlighter({
            ...options,
            langs: [
                // mermaid blocks become diagrams, so skip it like Nextra does
                ...Object.keys(bundledLanguages).filter(lang => lang !== 'mermaid'),
                antlr,
            ],
        });
    },
};

import { remarkGraphvizSvg } from 'remark-hpcc-graphviz-svg';
import simplePlantUML from '@akebifiky/remark-simple-plantuml';

const withNextra = nextra({
    mdxOptions: {
        rehypePrettyCodeOptions,
        remarkPlugins: [
            remarkGraphvizSvg,
            [
                simplePlantUML,
                {baseUrl: "https://www.plantuml.com/plantuml/svg"}
            ]
        ],
    },
    latex: true,
})

// Off as it was under the Pages Router: the three.js demos start twice in dev otherwise
const config = withNextra({ reactStrictMode: false });
// Remark plugin functions and the webpack rules below do not work with Turbopack,
// so the scripts in package.json pass --webpack.
const prevWebpack = config.webpack;
config.webpack = (
    config, context
) => {
    const realConfig = prevWebpack(config, context);
    realConfig.resolve = {
        ...realConfig.resolve,
        fallback: {
            "fs": false,
            "path": false,
            "os": false,
        }
    };
    realConfig.module.rules.push({
        test: /\.(glsl|vs|fs|vert|frag)$/i,
        use: [
            'raw-loader',
            'glslify-loader'
        ]
    });
    // Important: return the modified config
    return realConfig;
};

export default config
