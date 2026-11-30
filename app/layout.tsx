import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'

export const metadata: Metadata = {
    title: {
        default: 'Adam(Yidong) Liu - Personal Documentations',
        template: '%s – Nextra',
    },
}

const navbar = (
    <Navbar
        logo={<span>Adam(Yidong) Liu - Personal Documentations</span>}
        projectLink="https://github.com/shuding/nextra-docs-template"
        chatLink="https://discord.com"
    />
)

export default async function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" dir="ltr" suppressHydrationWarning>
            <Head />
            <body>
                <Layout
                    navbar={navbar}
                    footer={<Footer>Nextra Docs Template</Footer>}
                    pageMap={await getPageMap()}
                    docsRepositoryBase="https://github.com/shuding/nextra-docs-template"
                    sidebar={{ defaultMenuCollapseLevel: 1 }}
                    nextThemes={{ defaultTheme: 'dark' }}
                >
                    {children}
                </Layout>
            </body>
        </html>
    )
}
