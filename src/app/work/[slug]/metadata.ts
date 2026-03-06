import { Metadata } from 'next'
import { projects } from "@/content/projects"
import { profile } from "@/content/profile"

type Props = {
    params: Promise<{ slug: string }>
}

export async function generateMetadata(
    { params }: Props
): Promise<Metadata> {
    const { slug } = await params
    const project = projects.find((p) => p.slug === slug)

    if (!project) return {}

    return {
        title: `${project.title} | ${profile.fullName}`,
        description: project.summary,
        openGraph: {
            title: project.title,
            description: project.summary,
            images: [project.coverImage.src],
        },
    }
}
