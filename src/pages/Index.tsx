import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Index() {

const [idea,setIdea] = useState("");
const [result,setResult] = useState("");
const [showResult,setShowResult] = useState(false);
const [loading,setLoading] = useState(false);

const navigate = useNavigate();

const user = JSON.parse(localStorage.getItem("user") || "null");

const ideas = [
"Food Delivery App",
"AI Chatbot Platform",
"Online Learning Platform",
"Fitness Tracker SaaS",
"E-commerce Marketplace",
"Project Management Tool",
"AI Image Generator",
];

const randomIdea = () => {
const random = ideas[Math.floor(Math.random()*ideas.length)];
setIdea(random);
};


/* AI PROMPT (THIS WILL BE COPIED) */

const aiPrompt = `
Act as a senior frontend architect and UI engineer.

Generate a complete modern SaaS frontend for a ${idea}.

Tech Stack:
React.js with Vite
TypeScript
Tailwind CSS
React Router
Axios
React Query
Zustand
Framer Motion

Pages to Build:
Landing Page
Authentication (Login & Register)
Dashboard
Main Application Interface
Marketplace Page
Detail Page
User Profile
Settings Page

Core Features:
User authentication UI
Dashboard layout
Search and filtering
Listing page
Detail page
User profile
Settings management
Responsive layout

UI Components:
Navbar
Sidebar
Cards
Forms
Modals
Tables
Charts
Pagination
Dropdowns
Tabs
Notifications

Design Style Inspiration:
Notion
Stripe Dashboard
Vercel

Folder Structure:

src/
components/
ui/
layouts/
pages/
hooks/
services/
store/
types/
utils/
assets/
`;


/* GENERATE PROJECT */

const generateProject = () => {

setLoading(true);

setTimeout(()=>{
    const generatedResult = `

    Project Title: ${idea}
    
    Description:
    The ${idea} is a modern SaaS platform designed to provide users with a powerful and intuitive experience.
    
    --------------------------------------------
    
    Core Features:
    
    1. User Authentication
    Users can create accounts, login and manage their profile.
    
    2. Dashboard
    Users get a personalized dashboard with analytics.
    
    3. Content Management
    Admins can manage data and platform content.
    
    4. Real Time Interaction
    Chat or notification system for updates.
    
    5. Settings
    Users can update profile settings and preferences.
    
    --------------------------------------------
    
    Pages in the Application:
    
    Landing Page
    Login / Register Page
    User Dashboard
    Marketplace / Content Listing Page
    Detail Page
    User Profile Page
    Settings Page
    Admin Panel (Optional)
    
    --------------------------------------------
    
    Frontend Tech Stack:
    
    React
    TypeScript
    Tailwind CSS
    React Router
    React Query
    Framer Motion
    
    --------------------------------------------
    
    Backend Suggestions:
    
    Node.js + Express
    Database: MongoDB
    Authentication: JWT
    API: REST API
    
    --------------------------------------------
    
    Suggested Folder Structure:
    
    src/
    
    components/
    ui/
    layouts/
    pages/
    hooks/
    services/
    store/
    types/
    utils/
    assets/
    
    --------------------------------------------
    
    Example Components:
    
    Navbar
    Sidebar
    Cards
    Forms
    Modals
    Charts
    Tables
    Dropdowns
    Tabs
    Pagination
    Toast Notifications
    
    --------------------------------------------
    
    Architecture:
    
    Frontend → React + TypeScript  
    Backend → Node.js + Express  
    Database → MongoDB  
    API Communication → Axios  
    
    --------------------------------------------
    
    UI Design Style Inspiration:
    
    Notion
    Stripe Dashboard
    Vercel
    
    --------------------------------------------
    
    Deployment Suggestion:
    
    Frontend → Vercel  
    Backend → Render / Railway  
    Database → MongoDB Atlas
    
    `;
setResult(generatedResult);

setLoading(false);
setShowResult(true);

},1500);

};


/* COPY PROMPT */

const copyPrompt = async () => {

await navigator.clipboard.writeText(aiPrompt);

alert("Prompt Copied!");

};


return(

<div className="bg-black text-white min-h-screen">

{/* NAVBAR */}

<div className="sticky top-0 backdrop-blur-xl bg-white/5 border-b border-white/10">

<div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

<h1 className="font-bold text-xl bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
PromptForge AI
</h1>

<div className="flex gap-6 items-center">

<a href="#features">Features</a>
<a href="#example">Example</a>

{user ? (

<button
onClick={()=>{
localStorage.removeItem("user");
window.location.reload();
}}
className="px-4 py-2 bg-red-500 rounded-xl"
>
Logout
</button>

) : (

<button
onClick={()=>navigate("/login")}
className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl"
>
Login
</button>

)}

</div>

</div>

</div>



{/* HERO */}

<section className="pt-40 pb-32 text-center px-6">

<h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
PromptForge AI
</h1>

<p className="text-xl text-gray-300 mb-10">
Turn Ideas Into Full Software Projects Using AI
</p>

<div className="max-w-2xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">

<textarea
value={idea}
onChange={(e)=>setIdea(e.target.value)}
placeholder="Describe your project idea..."
className="w-full h-32 bg-transparent border border-white/10 rounded-xl p-4 mb-4 outline-none"
/>

<div className="flex gap-4 justify-center">

<button
onClick={generateProject}
className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl"
>
Generate Project
</button>

<button
onClick={randomIdea}
className="px-6 py-3 border border-white/20 rounded-xl"
>
Random Idea
</button>

</div>

</div>

</section>



{/* FEATURES */}

<section id="features" className="py-32 px-6">

<h2 className="text-4xl font-bold text-center mb-16">
Features
</h2>

<div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

<div className="bg-white/5 p-8 rounded-2xl border border-white/10">
<h3 className="text-xl mb-3">AI Prompt Generator</h3>
<p className="text-gray-400">
Generate developer-ready prompts instantly.
</p>
</div>

<div className="bg-white/5 p-8 rounded-2xl border border-white/10">
<h3 className="text-xl mb-3">Random Startup Ideas</h3>
<p className="text-gray-400">
Kickstart projects with random SaaS ideas.
</p>
</div>

<div className="bg-white/5 p-8 rounded-2xl border border-white/10">
<h3 className="text-xl mb-3">Copy Prompt Instantly</h3>
<p className="text-gray-400">
Copy the generated prompt and use it in AI tools.
</p>
</div>

</div>

</section>



{/* RESULT SCREEN */}

{showResult && (

<motion.div
initial={{opacity:0,y:40}}
animate={{opacity:1,y:0}}
className="fixed inset-0 bg-black z-50 overflow-auto pt-32 pb-20 px-6"
>

<div className="max-w-4xl mx-auto">

<h1 className="text-5xl mb-10 text-center font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
Generated Project
</h1>

<div className="bg-white/5 border border-white/10 p-8 rounded-2xl">

<div className="flex justify-between mb-6">

<h2 className="text-xl font-semibold">
AI Generated Prompt
</h2>

<button
onClick={copyPrompt}
className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg"
>
Copy Prompt
</button>

</div>

{loading ? (

<div className="text-center text-xl animate-pulse">
Generating AI Prompt...
</div>

) : (

<pre className="whitespace-pre-wrap text-gray-200">
{result}
</pre>

)}

</div>

<div className="text-center mt-10">

<button
onClick={()=>setShowResult(false)}
className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl"
>
Back
</button>

</div>

</div>

</motion.div>

)}

</div>

);

}