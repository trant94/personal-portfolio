import { ExternalLinkIcon, GitBranchIcon, GitBranchMinusIcon } from "lucide-react";

const projects =[
    {
    id: 1, 
    title: "Snake Game",
    description: "A game that is applied OOP design and C++. It also requires Vanguard to check for any memory leakage",
    image: "/projects/snake game.png",
    tags: ["C++", "Object-Oriented Programming"],
    githubUrl: "https://github.com/COMPENG-2SH4-F2025/course-project-i-t"


    },

    {  id: 2, 
    title: "LIDAR",
    description: "A 3D-scanning device built from a microcontroller, Keil, and MatLab",
    image: "/projects/LIDAR.png",
    tags: ["Keil", "C++", "Communication Protocol", "MatLab"],
    demoUrl: "https://github.com/COMPENG-2SH4-F2025/course-project-i-t"},
  
    {id: 3, 
    title: "Luggage Transfer",
    description: "A 9-week project that aims to build a luggage transfer device. This project is a combination of Python and AutoCAD to construct the mechanism and summarize the data",
    image: "/projects/Luggage.png",
    tags: ["Python", "AutoCAD"],
    demoUrl: "https://app.notion.com/p/Luggage-Transfer-1607d3875bbf8187b99bf8fae67bff98?source=copy_link"
},



{id: 4, 
    title: "Phone Holder for Cane",
    description: "A purely AutoCAD project that designs a phone holder which is compatible with the cane",
    image: "/projects/Cane.png",
    tags: ["C++", "Object-Oriented Programming"],
    demoUrl: "https://github.com/COMPENG-2SH4-F2025/course-project-i-t"
},  

{id: 5, 
    title: "Logic Design",
    description: "5 total logic design labs that deal with logic gates, combinational, programmable, and sequential logic ",
    image: "/projects/Logic Design.png",
    tags: ["Verilog HDL"],
    githubUrl: "https://github.com/COMPENG-2SH4-F2025/course-project-i-t"
},  


{id: 6, 
    title: "Data Structure/Algorithm Labs",
    description: "COMPENG-2SI3",
    image: "/projects/Data.jpg",
    tags: ["C++", "Snake game"],
    githubUrl: "https://github.com/COMPENG-2SH4-F2025/course-project-i-t"
},  
{id: 7, 
    title: "Personal Portfolio",
    description: "One of my personal projects to self-study React, Tailwind, and Javascript",
    image: "/projects/Portfolio.png",
    tags: ["Tailwind, React, Javascript"],
    githubUrl: "https://github.com/COMPENG-2SH4-F2025/course-project-i-t"
},  
// {id: 6, 
//     title: "Penny Wise",
//     description: "Hackathon",
//     image: "/projects/snake game.png",
//     tags: ["Swift"],
//     githubUrl: "https://github.com/COMPENG-2SH4-F2025/course-project-i-t"
// },  



    
    


];

export const Projects = () =>{
    
    return (
     <section id="projects" className = "py-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                Feature <span className = "text-primary"> Projects </span> 
            </h2>
            <p className ="text-center mb-12 max-w-2xl mx-auto"> 
                These are my projects
            </p>
            <div className ="grid grid-cols-1 md:grid-cols=2 lg:grid-cols-3 gap-8">
                {projects.map((project,key)=> (
                <div
                    key = {key}
                    className = "group bg-card rounded-lg overflow-hidden shadow-xs card-hover"  
                    >
                    <div className = "h-48 overflow-hidden"> 
                        <img src = {project.image} 
                            alt ={project.title} 
                            className = "w-full h-full object-contain transition-transform duration-500 group-hover: scale-100"

                        />
                    </div> 

                    <div className = "p-6">
                        <div className = "flex flex-wrap gap-2 mb-4"> 
                                {project.tags.map((tag) => (
                                    <span className = "px-2 py-1 text-xs border font-medium rounded-full bg-secondary text-secondary-foreground">
                                        {tag}
                                    </span>
                                    



                                ))}
                        </div> 
                    




                    <div>
                        <h3 className = "text-xl font-semibold mb-1"> {project.title}</h3>
                        <p className = "text-muted-foreground text-sm mb-4"> 
                            {project.description}
                        </p>
                        <div className = "flex justify-between items-center">
                            <div className ="flex space-x-3">
                                <a href ={project.demoUrl} className ="text-foreground/80 hover:text-primary transition-colors duration-300"
                                    target = "blank"
                                >
                                    <ExternalLinkIcon/>
                                </a>
                                <a 
                                href = {project.githubUrl}
                                className = "text-foreground/80 hover: text-primary transition-colors duration-300"
                                target = "blank"

                                >
                                <GitBranchMinusIcon />

                                </a>

                            </div>
                        </div>
                    </div>
                </div>
        </div>
            
                )
                
                
                )}
            </div>


        </div>


        </section>



    );
    


};


