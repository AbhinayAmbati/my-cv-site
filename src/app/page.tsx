"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Github, Globe, Linkedin, Mail, MapPin, AppWindow } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground py-20">
      {/* Header Section */}
      <header className="relative mb-16">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="relative">
            <Avatar className="w-32 h-32 border-4 border-background shadow-xl relative">
              <AvatarFallback>AA</AvatarFallback>
              <AvatarImage src="/your-photo.jpg" alt="Ambati Abhinay" />
            </Avatar>
          </div>
          <div className="text-center md:text-left z-10">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
              Ambati Abhinay
            </h1>
            <p className="text-xl text-muted-foreground mb-2">
              Full Stack Developer & Freelancer
            </p>
            <p className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground mb-4">
              <MapPin className="w-4 h-4" />
              Guntur, Andhra Pradesh, India
            </p>
            <div className="flex gap-4 flex-wrap justify-center md:justify-start">
              <Button variant="outline" size="sm" className="backdrop-blur-sm bg-background/50" asChild>
                <Link href="https://portfolio.abhinayambati.com" target="_blank">
                  <AppWindow className="w-4 h-4 mr-2" />
                  Portfolio
                </Link>
              </Button>
              <Button variant="outline" size="sm" className="backdrop-blur-sm bg-background/50" asChild>
                <Link href="https://github.com/yourusername" target="_blank">
                  <Github className="w-4 h-4 mr-2" />
                  GitHub
                </Link>
              </Button>
              <Button variant="outline" size="sm" className="backdrop-blur-sm bg-background/50" asChild>
                <Link href="https://linkedin.com/in/yourusername" target="_blank">
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </Link>
              </Button>
              <Button variant="outline" size="sm" className="backdrop-blur-sm bg-background/50" asChild>
                <Link href="mailto:your.email@example.com">
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="space-y-16">
        {/* About Me Section */}
        <section>
          <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">About Me</h2>
          <Separator className="mb-4" />
          <p className="text-muted-foreground leading-relaxed">
            I am a passionate Full Stack Developer with expertise in modern web technologies.
            My journey in software development has equipped me with strong problem-solving
            skills and a keen eye for detail. I specialize in creating efficient,
            scalable, and user-friendly applications that make a difference.
          </p>
        </section>

        {/* Work Experience Section */}
        <section>
          <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">Work Experience</h2>
          <Separator className="mb-4" />
          <Card className="backdrop-blur-sm bg-card/50">
            <CardHeader>
              <CardTitle>Freelance Developer</CardTitle>
              <CardDescription>2022 - Present</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Developed custom web applications for various clients</li>
                <li>Implemented responsive designs and modern UI/UX practices</li>
                <li>Utilized technologies: React, Next.js, Node.js, MongoDB</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Education Section */}
        <section>
          <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">Education</h2>
          <Separator className="mb-4" />
          <Card className="backdrop-blur-sm bg-card/50">
            <CardHeader>
              <CardTitle>K L University</CardTitle>
              <CardDescription>Bachelor of Technology</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">2020 - 2024</p>
            </CardContent>
          </Card>
        </section>

        {/* Skills Section */}
        <section>
          <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">Skills</h2>
          <Separator className="mb-4" />
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-muted/50 rounded-xl p-6">
              <h3 className="font-semibold mb-4">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">React</Badge>
                <Badge variant="secondary">Next.js</Badge>
                <Badge variant="secondary">TypeScript</Badge>
                <Badge variant="secondary">Tailwind CSS</Badge>
                <Badge variant="secondary">HTML5/CSS3</Badge>
              </div>
            </div>
            <div className="bg-muted/50 rounded-xl p-6">
              <h3 className="font-semibold mb-4">Backend</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Node.js</Badge>
                <Badge variant="secondary">Express</Badge>
                <Badge variant="secondary">MongoDB</Badge>
                <Badge variant="secondary">PostgreSQL</Badge>
                <Badge variant="secondary">REST APIs</Badge>
              </div>
            </div>
            <div className="bg-muted/50 rounded-xl p-6">
              <h3 className="font-semibold mb-4">Tools & Others</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Git</Badge>
                <Badge variant="secondary">Docker</Badge>
                <Badge variant="secondary">AWS</Badge>
                <Badge variant="secondary">Jest</Badge>
                <Badge variant="secondary">CI/CD</Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section>
          <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">Projects</h2>
          <Separator className="mb-4" />
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="backdrop-blur-sm bg-card/50">
              <CardHeader>
                <CardTitle>E-Commerce Platform</CardTitle>
                <CardDescription>Full-stack web application</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  A modern e-commerce platform with real-time inventory management
                  and secure payment processing.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline">Next.js</Badge>
                  <Badge variant="outline">Node.js</Badge>
                  <Badge variant="outline">MongoDB</Badge>
                  <Badge variant="outline">Stripe</Badge>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="https://github.com/yourusername/project1">
                    <Github className="w-4 h-4 mr-2" />
                    View on GitHub
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-card/50">
              <CardHeader>
                <CardTitle>Task Management App</CardTitle>
                <CardDescription>Collaborative project management tool</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  A real-time task management application with team collaboration
                  features and analytics dashboard.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline">React</Badge>
                  <Badge variant="outline">Express</Badge>
                  <Badge variant="outline">PostgreSQL</Badge>
                  <Badge variant="outline">Socket.io</Badge>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href="https://github.com/yourusername/project2">
                    <Github className="w-4 h-4 mr-2" />
                    View on GitHub
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
