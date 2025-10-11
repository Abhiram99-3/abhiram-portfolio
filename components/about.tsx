"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Brain, Code, Lightbulb, Target } from "lucide-react"

export function About() {
  const features = [
    {
      icon: Brain,
      title: "AI Research",
      description: "Deep expertise in machine learning algorithms and neural network architectures",
    },
    {
      icon: Code,
      title: "Development",
      description: "Full-stack development with focus on AI-powered applications and systems",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Creating novel solutions that push the boundaries of what's possible with AI",
    },
    {
      icon: Target,
      title: "Impact",
      description: "Building AI systems that solve real-world problems and create meaningful value",
    },
  ]

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            I'm passionate about developing intelligent systems that blend theoretical AI knowledge with practical
            engineering solutions. My work focuses on creating AI applications that are not only technically
            sophisticated but also accessible and impactful.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-border/50 hover:border-primary/30"
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-pretty">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
