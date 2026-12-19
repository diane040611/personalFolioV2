import { config } from "@/lib/config";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Image from "next/image";

export default async function ProjectPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const project = config.projects.list.find(
    (p) => p.slug === slug
  );

  if (!project) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="text-4xl font-light mb-4">Project not found</h1>
        <Link href="/projects" className="text-black hover:underline">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="container-custom py-20">
      {/* Back Button */}
      <div className="fixed top-24 left-4 md:left-8 z-40">
        <Link 
          href="/projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur shadow-md border border-primary-500/20 text-black hover:text-primary-800 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Projects
        </Link>
      </div>

      {/* Project Header */}
      <div className="mb-12 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl tracking-tight text-black mb-4">
          {project.title}
        </h1>
        <div className="w-24 h-1 bg-gradient-to-r from-accent-400 to-accent-600 mx-auto rounded-full mb-6" />
        <p className="text-xl text-black mb-6 max-w-3xl mx-auto">{project.description}</p>
        
        {/* Project Links */}
        <div className="flex gap-4 mb-6 justify-center">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-transparent border-2 border-primary-800 text-black rounded-none font-semibold hover:bg-primary-800 hover:text-white transition-colors inline-flex items-center gap-2"
            >
              <ExternalLink size={18} />
              Live Site
            </a>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 justify-center">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-white text-black rounded-full text-sm border border-primary-500/30"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Project Details */}
      {project.details && project.details.length > 0 && (
        <div className="max-w-3xl mx-auto my-12">
          <ul className={`${project.details.length > 1 ? "list-disc list-inside " : "list-none "}text-black space-y-2 text-lg text-center mx-auto w-fit`}>
            {project.details.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Mixed Gallery (images + text) */}
      {project.gallery && (
        <div className="max-w-4xl mx-auto space-y-8 mb-16">
          {project.gallery?.map((item, i) =>
            item.type === "image" && item.src ? (
              <Image
                key={`gallery-image-${i}`}
                src={item.src}
                alt={item.alt || `${project.title} image ${i + 1}`}
                width={1200}
                height={800}
                className={
                  "portrait" in item && item.portrait
                    ? "rounded-lg shadow-md w-full max-w-md h-auto mx-auto"
                    : "rounded-lg shadow-md object-cover w-full"
                }
              />
            ) : item.type === "video" && item.src ? (
              <video
                key={`gallery-video-${i}`}
                src={item.src}
                controls
                playsInline
                preload="metadata"
                className="rounded-lg shadow-md w-full"
              />
            ) : (
              <p
                key={`gallery-text-${i}`}
                className="text-black text-lg leading-relaxed text-center"
              >
                {("text" in item && item.text) || ""}
              </p>
            )
          )}
        </div>
      )}

    </div>
  );
}
