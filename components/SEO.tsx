import Head from "next/head"

interface SEOProps {
    title: string
    description: string
    url: string
    image?: string
    type?: string
    twitterCard?: string
}

export default function SEO({
    title,
    description,
    url,
    image = "https://boo.world/boo_logo.png",
    type = "website",
    twitterCard = "summary"
}: SEOProps) {
    return (
        <Head>
            <meta charSet="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <link rel="preload" href="/rive/ghost.riv" as="fetch" crossOrigin="anonymous" />

            <title>{title}</title>
            <meta name="description" content={description} />
            <meta name="robots" content="index,follow" />

            {/* Open Graph */}
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:type" content={type} />
            <meta property="og:image" content={image} />

            {/* Twitter Card */}
            <meta name="twitter:card" content={twitterCard} />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />

            {/* Verification */}
            <meta name="facebook-domain-verification" content="tj6c47zvdbnh8ag8rccetmmoa4pjk4" />
            <meta name="naver-site-verification" content="b8c6f9a67f92e9196c14e688fb881c0598e670fb" />
        </Head>
    )
}