import WebConysel from '@/assets/videos/WebConysel.mp4'
import WebSelycon from '@/assets/videos/SelyCon-Talent.mp4'
import Blooklyn from '@/assets/imgs/Brooklin_proyect.png'
import RRHH from '@/assets/imgs/RRHH_proyect.png'
import FlutterSVG from '@/assets/imgs/Flutter.svg';
import JavaScriptSVG from '@/assets/imgs/JavaScript.svg';
import QuasarSVG from '@/assets/imgs/Quasar.svg';
import TailwindSVG from '@/assets/imgs/Tailwind.svg';
import VueSVG from '@/assets/imgs/Vue.svg';
import ApacheCordovaSVG from '@/assets/imgs/Apache-CordovaSVG.svg';
import VuetifySVG from '@/assets/imgs/VuetifySVG.svg';


export const projects =[
    {
        title: 'WEB Conysel',
        description: 'Developed a corporate website, handling both frontend and backend development using Vue.js and Strapi CMS. Implemented a structured and scalable content management system, while leveraging Git and GitHub for version control and collaborative development.',
        video: WebConysel,
        link: 'https://conisel.com',
        techs:[VueSVG,JavaScriptSVG]
    },
    {
        title: 'WEB Selycon',
        description: 'Developed a corporate website, handling both frontend and backend development using Vue.js and Strapi CMS. Implemented a structured and scalable content management system, while leveraging Git and GitHub for version control and collaborative development.',
        video: WebSelycon,
        link: 'https://selycontalent.com',
        techs:[VueSVG,JavaScriptSVG]
    },
    {
        title: 'APP Brooklyn',
        description: 'Developed a cross-platform mobile application using Quasar Framework, TypeScript, and Apache Cordova, with a backend powered by Node.js and Express.js. Integrated external APIs, performed API testing using Postman, and managed deployment through Azure DevOps. \n\nWorked directly with the client to gather requirements, understand business needs, provide tailored solutions, and collect feedback throughout the development process.',
        image: Blooklyn,
        techs:[TailwindSVG, VueSVG, QuasarSVG, ApacheCordovaSVG]
    },
    {
        title: 'WEB Frontend  RRHH + AI',
        description: 'Developed an AI-powered recruitment tool designed to optimize and streamline hiring processes. The platform leverages Artificial Intelligence to automate candidate evaluation and management, reducing manual workload and improving recruitment efficiency. \n\n Provides intelligent support for decision-making, helping HR departments assess candidates more effectively and optimize the overall talent acquisition process.',
        image: RRHH,
        techs:[TailwindSVG, VueSVG, VuetifySVG]
    },
]