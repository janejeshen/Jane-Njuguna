
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Experience = () => {
  const experiences = [
    {
      title: "Data Analyst Intern",
      company: "Kurasa Africa",
      period: "June 2025 – Present",
      description: `• Clean and organize school assessment data to make sure it is accurate and ready for analysis.
• Use Python and SQL to bring together student, class, and school data for regular reports.
• Build dashboards to track student performance, attendance, and areas that may need attention.
• Explore results to identify trends and share useful insights with academic and operations teams.
• Maintain clear records of data sources and reporting processes.
• Automate regular reports and data checks to reduce manual work.`,
      technologies: [
        "Python (Pandas, NumPy, Jupyter)",
        "SQL (PostgreSQL)",
        "Power BI",
        "Looker Studio",
        "Excel",
        "Matplotlib",
        "Seaborn",
        "Git/GitHub"
      ]
    },
    {
      title: "Data Analyst Intern",
      company: "Kiondo Market",
      period: "July 2023 – December 2023",
      description: `• Analyzed sales, costs, and profits to understand how different products were performing.
• Built dashboards to track revenue, sales, profit margins, and stock wastage.
• Reviewed product performance and suggested ways to improve pricing, promotions, and product selection.
• Analyzed discounts to understand their effect on sales and profits.
• Studied customer purchases to identify buying patterns and cross-selling opportunities.
• Worked with operations teams to monitor stock levels, reduce stockouts, and limit waste.
• Cleaned and organized sales and inventory data for accurate reporting.`,
      technologies: [
        "Python (Pandas, NumPy, Jupyter)",
        "MySQL",
        "Looker Studio",
        "Excel/Google Sheets",
        "Matplotlib",
        "Seaborn",
        "Git/GitHub"
      ]
    },
    {
      title: "Online Marketer",
      company: "Freelancer (Upwork)",
      period: "December 2021 – May 2022",
      description: `• Planned and managed online marketing campaigns for e-commerce stores and NFT projects.
• Helped grow online communities through Discord, Telegram, and social media.
• Promoted product launches and worked with creators to reach more people.
• Tested marketing messages and landing pages to improve engagement and conversions.
• Tracked campaign results and prepared weekly reports with recommendations.
• Created content for social media, emails, and landing pages.`,
      technologies: [
        "Discord",
        "X & Telegram",
        "Looker Studio",
        "Canva / Figma",
        "Excel / Google Sheets"
      ]
    }
  ];

  const education = [
    {
      degree: "Diploma in Data Science and Analytics",
      school: "Zetech University",
      period: "January 2024 – Present",
      description: `• Studying statistics, data analysis, databases, and machine learning.
• Gained practical experience with Python, SQL, and data visualization.
• Worked on projects involving dashboards, machine learning, and ETL pipelines.
• Collaborated on projects using Git and learned to present findings clearly.`
    },
    {
      degree: "Data Science and Analytics",
      school: "Moringa School",
      period: "July 2022 – February 2023",
      description: `• Completed practical training in Python, SQL, statistics, and machine learning.
• Worked on data cleaning, exploratory analysis, and predictive models.
• Used visualizations and dashboards to communicate findings.
• Gained experience working with Jupyter notebooks and Git.`
    },
    {
      degree: "BSc in Community Health and Development",
      school: "Catholic University of Eastern Africa",
      period: "November 2020 – April 2022"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Experience & <span className="bg-gradient-primary bg-clip-text text-transparent">Education</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A look at my work experience and education.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Experience */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-primary">
              Professional Experience
            </h3>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <Card key={index} className="p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3">
                    <h4 className="text-lg font-bold text-foreground">{exp.title}</h4>
                    <Badge variant="outline" className="self-start sm:self-auto mt-1 sm:mt-0">
                      {exp.period}
                    </Badge>
                  </div>
                  <p className="text-primary font-medium mb-3">{exp.company}</p>
                  <div className="text-muted-foreground mb-4 whitespace-pre-line">{exp.description}</div>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-primary">Education</h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3">
                    <h4 className="text-lg font-bold text-foreground">{edu.degree}</h4>
                    <Badge variant="outline" className="self-start sm:self-auto mt-1 sm:mt-0">
                      {edu.period}
                    </Badge>
                  </div>
                  <p className="text-primary font-medium mb-3">{edu.school}</p>
                  {edu.description && (
                    <div className="text-muted-foreground whitespace-pre-line">
                      {edu.description}
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
