"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "AI-Powered Assistant",
      description: "Developed a Retrieval-Augmented Generation (RAG) system to answer queries from uploaded PDFs.Used LangChain loaders and FAISS embeddings for efficient semantic search",
      image: "/ai-code-assistant-interface-with-syntax-highlighti.jpg",
      tags: ["Python", "Langchain", "FastAPI", "Streamlit"],
      github: "https://github.com/Abhiram99-3/Rag_multichatbot",
      demo: "#",
    },
    {
      title: "Linkdin Post Generator",
      description: "Built a LinkedIn Post Generator using Generative AI, hosted on Streamlit for interactive user access.Added customizable options like tags, post length, and language for tailored content generations",
      image: "/1.jpg",
      tags: ["Python", "Streamlit", "Langchain", "Promot"],
      github: "https://github.com/Abhiram99-3/Linkdin_post_Generator",
      demo: "#",
    },
    {
      title: "NLP Sentiment Analyzer",
      description: "Multi-language sentiment analysis tool with custom BERT fine-tuning",
      image: "/sentiment-analysis-dashboard.png",
      tags: ["Python", "Streamlit", "Scikit-Learn", "Machine learning"],
      github: "https://github.com/Abhiram99-3/Senitment_analy",
      demo: "#",
    },
    {
      title: "ML Model Deployment Platform",
      description: "Scalable platform for deploying and monitoring machine learning models",
      image: "/ml-model-deployment-dashboard-with-metrics.jpg",
      tags: ["Kubernetes", "MLflow", "AWS", "PostgreSQL"],
      github: "#",
      demo: "#",
    },
  ]

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            A showcase of AI-powered solutions and innovative applications
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-3 text-pretty">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                    asChild
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
