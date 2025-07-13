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
import { Github, Linkedin, Mail, MapPin, AppWindow, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Project {
  _id: string;
  title: string;
  description: string;
  shortDescription: string;
  technologies: string[];
  category: string;
  demoUrl: string;
  sourceCodeUrl: string;
  featured: boolean;
}

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(`${API_URL}/api/projects`);
        const data = await response.json();
        if (data.success) {
          setProjects(data.data);
        } else {
          setError('Failed to fetch projects');
        }
      } catch (error) {
        setError(`Error fetching projects: ${error instanceof Error ? error.message : 'Unknown error'}`);
      } finally {
        setLoading(false);
      }
    };

    if (API_URL) {
      fetchProjects();
    }
  }, [API_URL]);

  return (
    <div className="min-h-screen bg-background text-foreground py-20 px-4 sm:px-6 md:px-0">
      {/* Header Section */}
      <header className="relative mb-16">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="relative flex justify-center overflow-hidden rounded-xl w-full max-w-[200px] md:w-auto mx-auto md:mx-0">
            <Avatar className="w-35 h-44 border border-black dark:border-white shadow-xl relative rounded-xl transition-transform duration-300 hover:scale-110">
              <AvatarFallback>A</AvatarFallback>
              <AvatarImage
                src="https://res.cloudinary.com/dzntib1h5/image/upload/v1752424707/Abhi_b7dtas.png"
                alt="Abhinay Ambati"
                className="rounded-xl object-cover transition-transform duration-300"
              />
            </Avatar>
          </div>
          <div className="text-center md:text-left z-10 w-full md:w-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
              Abhinay Ambati
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-2">
              Full Stack Developer & Freelancer
            </p>
            <p className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground mb-4">
              <MapPin className="w-4 h-4" />
              Guntur, Andhra Pradesh, India
            </p>
            <div className="flex gap-3 md:gap-4 flex-wrap justify-center md:justify-start">
              <Button variant="outline" size="sm" className="backdrop-blur-sm bg-background/50 text-sm" asChild>
                <Link href="https://www.abhinayambati.codes" target="_blank">
                  <AppWindow className="w-3 md:w-4 h-3 md:h-4 mr-1.5 md:mr-2" />
                  Portfolio
                </Link>
              </Button>
              <Button variant="outline" size="sm" className="backdrop-blur-sm bg-background/50 text-sm" asChild>
                <Link href="https://github.com/AbhinayAmbati" target="_blank">
                  <Github className="w-3 md:w-4 h-3 md:h-4 mr-1.5 md:mr-2" />
                  GitHub
                </Link>
              </Button>
              <Button variant="outline" size="sm" className="backdrop-blur-sm bg-background/50 text-sm" asChild>
                <Link href="https://linkedin.com/in/abhinay-ambati" target="_blank">
                  <Linkedin className="w-3 md:w-4 h-3 md:h-4 mr-1.5 md:mr-2" />
                  LinkedIn
                </Link>
              </Button>
              <Button variant="outline" size="sm" className="backdrop-blur-sm bg-background/50 text-sm" asChild>
                <Link href="mailto:abhinayambati4@gmail.com">
                  <Mail className="w-3 md:w-4 h-3 md:h-4 mr-1.5 md:mr-2" />
                  Email
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="space-y-12 md:space-y-16">
        {/* About Me Section */}
        <section>
          <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">About Me</h2>
          <Separator className="mb-3 md:mb-4" />
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            I am a passionate Full Stack Developer skilled in building responsive and user-friendly web applications using technologies like React, Next.js, Express, and MongoDB.
            I enjoy solving problems, writing clean code, and creating smooth user experiences. I&apos;m always eager to learn new tools, stay updated with the latest trends, and work on projects that make a real impact.
            Whether working alone or in a team, I focus on writing efficient, scalable, and maintainable code.
          </p>
        </section>

        {/* Work Experience Section */}
        <section>
          <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">Work Experience</h2>
          <Separator className="mb-3 md:mb-4" />
          <Card className="backdrop-blur-sm bg-card/50">
            <CardHeader className="pb-2 md:pb-4">
              <CardTitle className="text-lg md:text-xl">Freelance Developer</CardTitle>
              <CardDescription>2024 - Present</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1.5 md:space-y-2 text-sm md:text-base text-muted-foreground">
                <li>Built fully responsive, custom web applications tailored to client needs across various industries.</li>
                <li>Designed and developed intuitive user interfaces using React, Tailwind CSS, and modern design principles.</li>
                <li>Created secure RESTful APIs and backend systems using Node.js, Express, and MongoDB.</li>
                <li>Integrated third-party services like payment gateways, email services, and cloud storage (e.g., Cloudinary).</li>
                <li>Implemented authentication systems, admin dashboards, and role-based access controls.</li>
                <li>Implemented JWT-based authentication and authorization for secure user sessions.</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Education Section */}
        <section>
          <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">Education</h2>
          <Separator className="mb-3 md:mb-4" />
          <Card className="backdrop-blur-sm bg-card/50">
            <CardHeader className="pb-2 md:pb-4">
              <CardTitle className="text-lg md:text-xl">Bachelor of Technology (B.Tech) – Computer Science and Engineering</CardTitle>
              <CardDescription>KL University, Andhra Pradesh</CardDescription>
              <CardDescription>2023 - 2027</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1.5 md:space-y-2 text-sm md:text-base text-muted-foreground">
                <li>Gained a strong foundation in computer science: Data Structures, Algorithms, DBMS, OS, and OOP.</li>
                <li>Developed a deep understanding of software development principles and best practices.</li>
                <li>Worked on real-world projects, gaining hands-on experience in full-stack development.</li>
                <li>Collaborated with clients to deliver high-quality, user-friendly web applications.</li>
                <li>Stayed updated with the latest web development trends and technologies.</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Certifications Section */}
        <section>
          <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">Certifications</h2>
          <Separator className="mb-3 md:mb-4" />
          <div className="grid gap-4 md:gap-6 md:grid-cols-2">
            <Card className="backdrop-blur-sm bg-card/50">
              <CardHeader>
                <CardTitle>AWS Cloud Practitioner</CardTitle>
                <Badge variant="outline" className="border-primary dark:border-white">Cloud Computing</Badge>
                <CardDescription>Issued by Amazon Web Services</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Comprehensive understanding of AWS Cloud concepts, services, security, architecture, pricing, and support.</p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="https://www.credly.com/badges/de0fbcfc-9f7e-40bf-862d-4faf6bcd1266/public_url" target="_blank">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Verify Certificate
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-card/50">
              <CardHeader>
                <CardTitle>MongoDB Associate Developer</CardTitle>
                <Badge variant="outline" className="border-primary dark:border-white">Database</Badge>
                <CardDescription>Issued by MongoDB</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Advanced proficiency in MongoDB, NoSQL, and modern database development practices.</p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="https://www.credly.com/badges/cf353cf1-8da9-4623-9d15-8726fe683af2/public_url" target="_blank">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Verify Certificate
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-card/50">
              <CardHeader>
                <CardTitle>Oracle Cloud Infrastructure 2024 Generative AI Certified Professional</CardTitle>
                <Badge variant="outline" className="border-primary dark:border-white">Generative AI</Badge>
                <CardDescription>Issued by Oracle</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Advanced proficiency in Generative AI, Oracle Cloud Infrastructure, and modern cloud development practices.</p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="https://catalog-education.oracle.com/pls/certview/sharebadge?id=62DCA3D701BD45C121590328CA075C7619E3CF5FF1425DC8009B3C889259EF03" target="_blank">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Verify Certificate
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-card/50">
              <CardHeader>
                <CardTitle>Salesforce Certified AI Associate</CardTitle>
                <Badge variant="outline" className="border-primary dark:border-white">AI</Badge>
                <CardDescription>Issued by Salesforce</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Advanced proficiency in AI, Salesforce, and modern AI development practices.</p>
                <Button variant="outline" size="sm" asChild>
                  <Link href="https://drive.google.com/file/d/1Zq4ljneGwOFRsV3oMLkYOjCDuhhXY66M/view?usp=sharing" target="_blank">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Verify Certificate
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Skills Section */}
        <section>
          <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">Skills</h2>
          <Separator className="mb-4" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="backdrop-blur-sm bg-card/50">
              <CardHeader>
                <CardTitle className="text-lg">Frontend</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-primary dark:border-white">React</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">Next.js</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">TypeScript</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">Tailwind CSS</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">HTML5/CSS3</Badge>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-card/50">
              <CardHeader>
                <CardTitle className="text-lg">Backend</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-primary dark:border-white">Spring Boot</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">Node.js</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">Express</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">REST APIs</Badge>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-card/50">
              <CardHeader>
                <CardTitle className="text-lg">Database</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-primary dark:border-white">MongoDB</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">PostgreSQL</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">MySQL</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">Firebase</Badge>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-card/50">
              <CardHeader>
                <CardTitle className="text-lg">Tools & Others</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-primary dark:border-white">Git</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">VS Code</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">AWS</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">IntelliJ IDEA</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">Postman</Badge>
                <Badge variant="outline" className="border-primary dark:border-white">Figma</Badge>

              </CardContent>
            </Card>
          </div>
        </section>

        {/* Projects Section */}
        {!loading && !error && projects.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">Projects</h2>
            <Separator className="mb-4" />
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <Card key={project._id} className="backdrop-blur-sm bg-card/50">
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                    <Badge variant="outline" className="border-primary dark:border-white">{project.category}</Badge>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      {project.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, index) => (
                        <Badge key={index} variant="outline">{tech}</Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={project.sourceCodeUrl} target="_blank">
                          <Github className="w-4 h-4 mr-2" />
                          GitHub
                        </Link>
                      </Button>
                      {project.demoUrl && (
                        <Button variant="outline" size="sm" asChild>
                          <Link href={project.demoUrl} target="_blank">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Live Demo
                          </Link>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
