// Skills Section Logos
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logos
import webverseLogo from './assets/company_logo/novanectar.jpg';
import agcLogo from './assets/company_logo/acmegrade.png';


// Education Section Logos
import glaLogo from './assets/education_logo/uu.jpg';
import bsaLogo from './assets/education_logo/pngpg.jpg';
import vpsLogo from './assets/education_logo/usr.jpg';

// Project Section Logos
import ecommerceLogo from './assets/work_logo/ecommerceLogo.png';
import movieLogo from './assets/work_logo/movieLogo.png';
import worldExploreLogo from './assets/work_logo/worldExploreLogo.png';
import pokemonLogo from './assets/work_logo/pokemonLogo.png';
import todoLogo from './assets/work_logo/todoLogo.png';
import weatherLogo from './assets/work_logo/weatherLogo.png';
import tanstackLogo from './assets/work_logo/tanstackLogo.png';



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: webverseLogo,
      role: "Fullstack Developer",
      company: "Novanectar Pvt. Ltd.",
      date: "March 2025 - July 2025",
      desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "TypeScript",
        "Node JS",
        "Tailwind CSS",
        "MongoDB",
        "Redux",
        "Express JS",
      ],
    },
    {
      id: 1,
      img: agcLogo,
      role: "Machine Learning With Python Intern",
      company: "Acmegrade",
      date: "June 2024 - August 2024",
      desc: "Enthusiastic about machine learning and data science, with hands-on experience in Python, NumPy, pandas, scikit-learn, and basic model building. Comfortable with data preprocessing, exploratory data analysis (EDA), and training simple ML models. Continuously learning to improve model performance and understand real-world applications.",
      skills: [
        "Python",
        "NumPy",
        "Pandas",
        "scikit-learn",
        "Matplotlib",
        "Seaborn (Data Visualization)",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: glaLogo,
      school: "Uttaranchal University, Dehradun, Uttarakhand",
      date: "Aug 2023 - July 2025",
      grade: "8.09 CGPA",
      desc: "I have completed my Master's degree (MCA) in Computer Applications from Uttaranchal University, Dehradun, Uttarakhand. During my time at UU, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at UU University has been instrumental in shaping my technical abilities and professional growth.",
      degree: "Master of Computer Applications - MCA",
    },
    {
      id: 1,
      img: bsaLogo,
      school: "PNGPG College, Ramnagar, Nainital, Uttarakhand",
      date: "Oct 2020 - Aug 2023",
      grade: "57%",
      desc: "I completed my Bachelor's degree in Science (B.Sc.) in Mathematics from PNGPG College, Ramnagar, Nainital, Uttarakhand. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of logical and critical thinking.",
      degree: "Bachelor of Science - BSC (Maths)",
    },
    {
      id: 2,
      img: vpsLogo,
      school: "USR Indu Inter College",
      date: "Apr 2019 - March 2020",
      grade: "83.4%",
      desc: "I completed my class 12 education from USR Indu Inter College, basai, under the Uttarakhand board, where I studied Science with Physics, Chemistry, and Mathematics (PCM).",
    },
    {
      id: 3,
      img: vpsLogo,
      school: "USR Indu Inter College",
      date: "Apr 2017 - March 2018",
      grade: "88%",
      desc: "I completed my class 10 education from USR Indu Inter College, basai, under the Uttarakhand board, where I studied Science with PCM.",
      degree: "Uttarakhand Board (X), Science",

    },
  ];
  
  export const projects = [
    {
  id: 1,
  title: "Ecommerce Website",
  description:
    "A responsive ecommerce platform built with React.js that allows users to browse, search, and purchase products. Features include product filtering, cart management, and a modern UI for a smooth shopping experience.",
  image: ecommerceLogo, 
  tags: ["React JS", "HTML", "CSS", "JavaScript", "API"],
  github: "https://github.com/ReachMuskan/MuskanReactEcom",
  webapp: "https://react-e-com-by-muskan.netlify.app",

},
{
  id: 2,
  title: "World Explore Website",
  description:
    "An engaging front-end website showcasing various countries with images, facts, and cultural highlights. Perfect for users looking to learn more about different parts of the world.",
  image: worldExploreLogo,
  tags: ["React JS", "HTML", "CSS", "JavaScript", "API"],
  github: "https://github.com/ReachMuskan/World_Explore_Website.git",
  webapp: "https://countryexplorebymuskan.netlify.app",
},
{
  id: 3,
  title: "Pokemon Explorer",
  description:
    "A fun and interactive app to explore various Pokémon using the PokéAPI. Features include search, type filtering, and viewing detailed stats of each Pokémon.",
  image: pokemonLogo,
  tags: ["React JS", "API", "CSS", "JavaScript"],
  github: "https://github.com/ReachMuskan/pokemonWebsite.git",
  webapp: "https://pokemonnewbymuskan.netlify.app",
},
{
  id: 4,
  title: "ToDo App",
  description:
    "A minimalist task management app built using React. Users can add, mark, and delete tasks. Simple and efficient for daily use.",
  image: todoLogo,
  tags: ["React JS", "HTML", "CSS", "JavaScript"],
  github: "https://github.com/ReachMuskan/todo-app",
  webapp: "https://dailytodobymuskan.netlify.app",
},
{
  id: 5,
  title: "Weather Application",
  description:
    "A sleek weather forecasting app using OpenWeatherMap API. Users can search any city and view real-time weather updates with dynamic UI changes.",
  image: weatherLogo,
  tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
  github: "https://github.com/ReachMuskan/Weather_Websitenew",
  webapp: "https://weatherappbymuskan.netlify.app",
},
{
  id: 6,
  title: "TanStack Query App",
  description:
    "A React application showcasing efficient data fetching, caching, and synchronization using TanStack React Query. Ideal for learning server-state management and API integration with modern best practices.",
  image: tanstackLogo,
  tags: ["React JS", "TanStack Query", "Axios", "JavaScript", "API"],
  github: "https://github.com/ReachMuskan/TanStack_Query_App.git",
  webapp: "https://tanstackquerybymuskan.netlify.app",
},

{
  id: 7,
  title: "Movie Explore Website",
  description:
    "A responsive and dynamic movie-themed website where users can explore movies, view details, and enjoy a smooth browsing experience. Built with React for interactive UI and custom CSS for a visually appealing design.",
  image: movieLogo,
  tags: ["React JS", "JavaScript", "Custom CSS", "Responsive Design"],
  github: "https://github.com/ReachMuskan/movie-website", 
  webapp: "https://moviesreactwebsitebymuskangusain.netlify.app",
},
];  