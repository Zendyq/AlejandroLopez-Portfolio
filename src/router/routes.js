import Home from "@/pages/Home.vue"
const routes = [
    {
        path:'/',
        name:'HOME',
        component: Home,
        hash: '#home'
    },
    {
        path:'/about',
        name:'ABOUT',
        component: Home,
        hash: '#about'
    },
    {
        path:'/projects',
        name:'PROJECTS',
        component: Home,
        hash: '#projects'
    },
    {
        path:'/skills',
        name:'SKILLS',
        component: Home,
        hash: '#skills'
    },

    {
        path:'/experience',
        name:'EXPERIENCE',
        component: Home,
        hash: '#experience'
    },
]

export default routes