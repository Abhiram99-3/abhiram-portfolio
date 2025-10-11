"use client"

import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Award, Calendar } from "lucide-react"

export function Education() {
  const education = [
    {
      degree: "B.Tech in Artificial Intelligence & Machine Learning",
      institution: "Narasaraopet institute of technology",
      duration: "2021 - 2025",
      cgpa: "7.5/10.0",
      description:
        "Specialized in deep learning, and natural language processing with hands-on experience in research projects.",
    },
    {
      degree: "Higher Secondary Education",
      institution: "Modern Junior College",
      duration: "2018 - 2020",
      cgpa: "77%",
      description: "Mathematics, Physics, Chemistry with focus on computational thinking and problem-solving.",
    },
  ]

  const certifications = [
    "Deep Learning Specialization - Coursera",
    "AWS Machine Learning Specialty",
    "TensorFlow Developer Certificate",
    "Google Cloud Professional ML Engineer",
  ]

  return (
    <section id="education" className="py-20 gradient-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Education & Certifications
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Academic foundation and continuous learning in AI and machine learning
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {education.map((edu, index) => (
            <Card key={index} className="group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2 text-balance">{edu.degree}</h3>
                    <p className="text-primary font-medium mb-1">{edu.institution}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Award className="w-4 h-4" />
                        <span>CGPA: {edu.cgpa}</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-pretty">{edu.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6">
            <h3 className="text-2xl font-semibold text-foreground mb-6 text-center">Professional Certifications</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-3 rounded-lg bg-secondary/50 hover:bg-primary/10 transition-colors"
                >
                  <Award className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{cert}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
