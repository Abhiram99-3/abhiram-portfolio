"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"

export function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative ai-grid">
      <div className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-8 animate-slide-in-up">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold text-foreground text-balance">Kothuri Abhiram</h1>
              <h2 className="text-2xl lg:text-3xl text-primary font-semibold">AI Engineer</h2>
              <p className="text-xl text-muted-foreground text-pretty max-w-2xl">
                B.Tech in Artificial Intelligence & Machine Learning
              </p>
            </div>

            <p className="text-lg text-muted-foreground text-pretty max-w-2xl leading-relaxed">
              I craft intelligent systems that bridge the gap between cutting-edge AI research and real-world
              applications, creating solutions that not only perform exceptionally but also deliver meaningful impact.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground animate-glow"
                onClick={() => scrollToSection("projects")}
              >
                View My Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-secondary-foreground hover:bg-primary hover:text-primary-foreground bg-transparent"
                onClick={() => scrollToSection("contact")}
              >
                Get In Touch
              </Button>
            </div>

            <div className="flex items-center space-x-6 pt-4">
              <a href="https://github.com/Abhiram99-3?tab=repositories" className="text-secondary-foreground hover:text-primary transition-colors">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/abhiram23" className="text-secondary-foreground hover:text-primary transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="abhiramkothuri8@gmail.com" className="text-secondary-foreground hover:text-primary transition-colors">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Right side - Profile image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/20 animate-float">
                <img
                  src="/professional-ai-engineer-in-blue-suit--modern-port.jpg"
                  alt="Kothuri Abhiram - AI Engineer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/10 rounded-full blur-xl -z-10"></div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-primary" />
        </div>
      </div>
    </section>
  )
}
