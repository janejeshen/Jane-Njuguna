import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

type Project = {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  insights?: string[];
};

const isRealLink = (url?: string) => !!url && url !== "#";

const Projects = () => {
  const projects: Project[] = [
    {
    title: "Sales Performance Dashboard",
    description:
      "An interactive dashboard for tracking sales, comparing product performance and spotting trends across customers and regions.",
    image:
      "https://res.cloudinary.com/dx2qp6k0j/image/upload/f_auto,q_auto,w_1200/v1757962795/Sales_Dashboard_vfmupg.png",
    technologies: ["Streamlit", "Plotly", "Pandas", "Python","PowerBi"],
    liveUrl:
      "https://janejeshen-sales-performance-dashboard-streamlit-app-ggstz8.streamlit.app/",
    githubUrl: "https://github.com/janejeshen/Sales-Performance-Dashboard",
    insights: [
      "Sales trends: See which months are busy and which are slow.",
      "Customer groups: Compare buying habits across different customer types.",
      "Top customers: Identify your regular and high-value buyers.",
      "Product performance: See which items bring in the most profit.",
      "Order sizes: Track average order values and how they change.",
      "Discounts: Check how promotions affect sales and profit.",
      "Sales forecasts: Use past trends to help plan ahead.",
    ],
    }
,
    {
      title: "AgroVision AI",
      description:
        "Used satellite images and machine learning to identify cocoa, rubber and oil palm plantations in Côte d’Ivoire. The project explores how this approach can make crop mapping faster and support better land-use planning.",
      insights: [
        "Uses satellite images to reduce the need for repeated farm visits.",
        "Can support crop mapping and land-use planning.",
        "The approach could be adapted for other crops and locations.",
      ],
      image: "https://res.cloudinary.com/dx2qp6k0j/image/upload/v1757962612/Agrovision_AI_fdfqkr.png",
      technologies: [
        "Python",
        "Jupyter Notebook",
        "NumPy",
        "pandas",
        "scikit-learn",
        "XGBoost",
        "LightGBM",
        "joblib",
        "Streamlit",
        "GeoPandas",
        "Rasterio",
        "Shapely",
        "Matplotlib",
        "Plotly",
        "tqdm",
      ],
      githubUrl: "https://github.com/janejeshen/AgroVision-AI",
    },
    {
      title: "lodgenius – Hotel & Airbnb Recommendation System",
      description:
        "A recommendation system that uses machine learning to suggest hotels and Airbnbs based on preferences such as price, location and reviews.",
      image: "https://res.cloudinary.com/dx2qp6k0j/image/upload/v1757962647/LodGenius_vznrbm.png",
      technologies: [
        "Python", "Pandas", "NumPy", "Scikit-learn", "SciPy",
        "NLTK", "spaCy", "Gensim", "Matplotlib", "Seaborn",
        "WordCloud", "langdetect", "IPython/Jupyter"
      ],
      githubUrl: "https://github.com/janejeshen/lodgenius-Hotel-Airbnb-Recommendation-System",
      insights: [
        "Suggests places to stay based on price, location and reviews.",
        "Uses travel and review patterns to learn what users may prefer.",
      ]
    }
,
    {
      title: "HemaSpectra – Blood Health Classifier",
      description:
        "A machine learning tool that uses light readings from blood samples to estimate HDL, hemoglobin and LDL levels. It also presents the predictions and model performance in a clear format.",
      image: "https://res.cloudinary.com/dx2qp6k0j/image/upload/v1757962621/HemaSpectra_j2f26q.png",
      technologies: ["Python", "Jupyter Notebook", "scikit-learn (machine learning)", "Pandas", "NumPy", "Matplotlib"],
      githubUrl: "https://github.com/janejeshen/HemaSpectra-Classifier",
      insights: [
        "Presents predicted health markers in an easy-to-read format.",
        "Can flag results that may need review by a qualified health professional."
      ]
    }
,
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A few projects I've worked on, using data to explore problems and build practical solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const hasLive = isRealLink(project.liveUrl);
            const hasGit = isRealLink(project.githubUrl);

            const ImageEl = (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
            );

            return (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-elegant transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image + persistent bottom toolbar */}
                <div className="relative overflow-hidden">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} live site (click image)`}
                    >
                      {ImageEl}
                    </a>
                  ) : (
                    ImageEl
                  )}

                  {/* Persistent action bar (always visible) */}
                  <div className="absolute inset-x-0 bottom-0">
                    <div className="bg-gradient-to-t from-black/85 via-black/50 to-transparent">
                      <div className="flex items-center justify-between px-4 pb-3 pt-4">
                        <div className="flex space-x-2">
                          {hasLive ? (
                            <Button
                              asChild
                              size="sm"
                              className="bg-black border-black text-teal hover:bg-black/90"
                              title="Open live site"
                            >
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${project.title} live site`}
                              >
                                <ExternalLink size={16} />
                                <span className="ml-2">Live</span>
                              </a>
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              disabled
                              className="bg-black text-white/60 border-black"
                              title="Live link coming soon"
                            >
                              <ExternalLink size={16} />
                              <span className="ml-2">Live</span>
                            </Button>
                          )}

                          {hasGit ? (
                            <Button
                              asChild
                              size="sm"
                              className="bg-black border-black text-teal hover:bg-black/90"
                              title="Open GitHub repo"
                            >
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${project.title} GitHub repo`}
                              >
                                <Github size={16} />
                                <span className="ml-2">GitHub</span>
                              </a>
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              disabled
                              className="bg-black text-white/60 border-black"
                              title="GitHub link coming soon"
                            >
                              <Github size={16} />
                              <span className="ml-2">GitHub</span>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-teal transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Scrollable description + insights */}
                  <div className="space-y-3 max-h-44 md:max-h-56 overflow-y-auto pr-2">
                    <p className="text-muted-foreground whitespace-pre-line">
                      {project.description}
                    </p>

                    {project.insights && project.insights.length > 0 && (
                      <div>
                        <p className="font-semibold text-teal">
                          Insights
                        </p>
                        <ul className="list-disc pl-5 text-sm text-muted-foreground">
                          {project.insights.map((tip, i) => (
                            <li key={i}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Tech badges */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-deep-black text-teal border-deep-black transition-colors duration-300"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
