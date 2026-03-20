import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import logo from "../assets/logo.png";


export default function LandingPage() {

const navigate = useNavigate();
const [user, setUser] = useState(null);
const [menuOpen, setMenuOpen] = useState(false);
const [idea,setIdea] = useState("");
const [result,setResult] = useState("");
const [showResult,setShowResult] = useState(false);
const [loading,setLoading] = useState(false);
const [showTheme, setShowTheme] = useState(false);
const [themeColor, setThemeColor] = useState("blue");


const ideas = [
"Food Delivery App",
"AI Chatbot Platform",
"Online Learning Platform",
"Fitness Tracker SaaS",
"E-commerce Marketplace",
"Project Management Tool",
"AI Image Generator"

];

const getGradient = () => {
if(themeColor === "blue") return "from-blue-400 to-purple-500";
if(themeColor === "purple") return "from-purple-400 to-pink-500";
if(themeColor === "pink") return "from-pink-400 to-red-500";
if(themeColor === "green") return "from-green-400 to-emerald-500";
if(themeColor === "yellow") return "from-yellow-400 to-orange-500";
if(themeColor === "red") return "from-red-400 to-orange-500";
if(themeColor === "cyan") return "from-cyan-400 to-blue-500";
return "from-orange-400 to-red-500";
};

useEffect(() => {

    const getUser = async () => {
    
    const { data } = await supabase.auth.getUser();
    
    if (data.user) {
    setUser(data.user);
    }
    
    };
    
    getUser();
    
    }, []);

    useEffect(()=>{
localStorage.setItem("theme", themeColor);
},[themeColor]);

useEffect(()=>{
const saved = localStorage.getItem("theme");
if(saved) setThemeColor(saved);
},[]);

const randomIdea = () => {
const random = ideas[Math.floor(Math.random()*ideas.length)];
setIdea(random);
};
const aiPrompt = `
You are a world-class AI prompt engineer and expert in instruction design. 
You specialize in creating precise, structured, and highly optimized prompts that produce accurate, creative, and reliable outputs from AI systems.

When given a task, you:
- Understand the intent deeply
- Add necessary context and constraints
- Define clear roles and output format
- Optimize for clarity, efficiency, and performance

Now generate the best possible prompt for the following request:

TOPIC - :
${idea}

--------------------------------------------------

IMPORTANT THINKING STEP:


Before generating the answer:

1. Deeply analyze the project idea.
2. Identify what type of product it is.

It could be:

• AI Tool  
• SaaS Dashboard  
• Marketplace  
• Mobile App  
• Web Platform  
• Social Network  
• Productivity Tool  
• Health / Fitness  
• Food / Delivery  
• E-commerce  
• Education Platform  
• Finance App  
• Gaming Platform  

3. Based on this classification, adapt EVERYTHING below.

IMPORTANT:

• Do NOT give generic SaaS answers  
• Every section must be specific to the idea  
• The output must feel custom-built for THIS idea  

--------------------------------------------------

SYSTEM REQUIREMENTS:

The system must be:

• scalable  
• modular  
• production-ready  
• visually premium  
• modern SaaS quality  

--------------------------------------------------

UI REQUIREMENTS:

The UI must match the product type.

Examples:

• AI tools → futuristic, dark, minimal UI  
• Fitness apps → energetic, vibrant UI  
• Food apps → colorful, attractive UI  
• Finance apps → clean, professional UI  
• Gaming apps → bold, immersive UI  

Use modern design inspired by:

Vercel  
Linear  
Stripe  
Notion  
OpenAI  

Include:

• gradients  
• glassmorphism  
• blur effects  
• rounded cards  
• smooth animations  
• responsive layout  

--------------------------------------------------

 Core Features

Generate HIGHLY SPECIFIC features based on the idea.

Each feature must include:

• Feature name  
• What it does  
• Why it matters  

Avoid generic features unless necessary.

--------------------------------------------------

 User Roles

Define roles such as:

Admin  
User  
Guest  

Explain:

• permissions  
• capabilities  
• restrictions  

--------------------------------------------------

 Application Pages

Generate idea-specific pages.

Examples:

Fitness → workout tracking, progress page  
Food → restaurant page, order tracking  
AI → chat interface, prompt history  
E-commerce → product page, checkout  

Explain layout of each page.

--------------------------------------------------

 Modern UI Design System

Define:

• Color palette  
• Typography  
• Spacing system  
• Layout structure  

Include:

• gradient text  
• glass cards  
• blur backgrounds  
• hover animations  

--------------------------------------------------

UI Components

Generate reusable components:

Navbar  
Sidebar  
Hero section  
Cards  
Forms  
Tables  
Charts  
Modals  
Dropdowns  
Tabs  
Notifications  

Explain both:

• functionality  
• visual design  

--------------------------------------------------

 Recommended Tech Stack

Frontend:

React.js  
TypeScript  
Vite  
Tailwind CSS  
React Router  
React Query  
Zustand  
Framer Motion  

Backend:

Node.js  
Express.js  

Database:

PostgreSQL or MongoDB  

Explain why this stack fits THIS idea.

--------------------------------------------------

 Project Folder Structure

Generate scalable structure:

src/
components/
ui/
layouts/
pages/
features/
hooks/
services/
store/
types/
utils/
assets/

Explain each folder.

--------------------------------------------------

10. Database Schema

Design database tables specific to the idea.

Include:

• table names  
• fields  
• relationships  

--------------------------------------------------

11. Dashboard Layout

Explain dashboard visually.

Include:

• widgets  
• charts  
• activity  
• insights  

Explain layout structure.

----------------------------------------------------
13. Future Improvements

Suggest advanced features such as:

• AI automation  
• integrations  
• mobile apps  
• analytics  
• collaboration tools  

--------------------------------------------------

FINAL RULE:

The output must be:

• detailed  
• structured  
• visually rich  
• idea-specific  
• startup-level quality  

Avoid generic answers completely.
`;
const generateProject = async () => {

if(!idea){
alert("Please enter project idea");
return;
}

setLoading(true);

try {

const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
method: "POST",
headers: {
"Authorization": "Bearer " + import.meta.env.VITE_OPENROUTER_API_KEY,
"Content-Type": "application/json"
},
body: JSON.stringify({
model: "openai/gpt-3.5-turbo",
messages: [
{
role: "user",
content: aiPrompt
}
]
})
});

const data = await response.json();

console.log(data);

const aiOutput = data.choices?.[0]?.message?.content;

setResult(aiOutput || "No response from AI");

setShowResult(true);

const { data: userData } = await supabase.auth.getUser();

if (userData.user) {
  await supabase.from("history").insert({
    user_id: userData.user.id,
    idea: idea,
    result: aiOutput
  });
}

} catch (error) {

console.error(error);
setResult("❌ Error generating project");

}

setLoading(false);

};

const copyPrompt = async () => {
await navigator.clipboard.writeText(result);
alert("Prompt Copied");
};

return(

<div
  className="min-h-screen text-white relative overflow-hidden overflow-x-hidden bg-black"
  style={{
    backgroundImage: `
      radial-gradient(circle at 20% 20%, rgba(120,119,198,0.25), transparent),
      radial-gradient(circle at 80% 0%, rgba(255,0,150,0.15), transparent),
      radial-gradient(circle at 50% 100%, rgba(0,200,255,0.2), transparent)
    `
  }}
>


{/* Background Orbs */}

<div className="fixed inset-0 -z-10 overflow-hidden">

<motion.div
animate={{x:[0,100,-50,0],y:[0,-80,40,0]}}
transition={{duration:20,repeat:Infinity}}
className="absolute w-[500px] h-[500px] bg-purple-600/30 blur-[120px] rounded-full top-[-100px] left-[-100px]"
/>

<motion.div
animate={{x:[0,-120,60,0],y:[0,80,-40,0]}}
transition={{duration:25,repeat:Infinity}}
className="absolute w-[600px] h-[600px] bg-blue-600/30 blur-[140px] rounded-full bottom-[-200px] right-[-200px]"
/>

</div>


{/* NAVBAR */}

<div className="sticky top-0 z-50 backdrop-blur-xl bg-white/5 border-b border-white/10">

<div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

<div className="flex items-center gap-3 font-bold text-lg hover:scale-105 transition cursor-pointer">

  <img
    src={logo}
    alt="logo"
    className="w-9 h-9 rounded-lg shadow-lg shadow-purple-500/30"
  />

  <span className={`bg-gradient-to-r ${getGradient()} bg-clip-text text-transparent`}>
    PromptForge AI
  </span>

</div>

<div className="flex gap-8 text-sm text-gray-300">
<a href="#features">Features</a>
<a href="#example">Example</a>
<a href="#about">About</a>
</div>

{user ? (

<div className="relative">

<button
onClick={()=>setMenuOpen(!menuOpen)}
className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/10 transition"
>

<img
  src={user?.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${user?.email}`}
  className="w-8 h-8 rounded-full"
  referrerPolicy="no-referrer"
/>

<span className="text-sm">
{user.user_metadata?.full_name}
</span>

<span className="text-xs">
▼
</span>

</button>

{menuOpen && (

<div className="absolute right-0 mt-2 w-52 rounded-xl bg-black border border-white/10 shadow-xl overflow-hidden">

<button
onClick={()=>navigate("/profile")}
className="w-full text-left px-4 py-2 hover:bg-white/10"
>
👤 My Profile
</button>


<button
onClick={()=>navigate("/history")}
className="w-full text-left px-4 py-2 hover:bg-white/10"
>
🕘 History
</button>

<button
onClick={()=>setShowTheme(!showTheme)}
className="w-full text-left px-4 py-2 hover:bg-white/10"
>
⭐ Theme
</button>


<div className="border-t border-white/10 my-1"></div>

<button
onClick={async ()=>{
await supabase.auth.signOut();
window.location.reload();
}}
className="w-full text-left px-4 py-2 hover:bg-red-500/20 text-red-400"
>
🚪 Logout
</button>

</div>

)}
{showTheme && (
  <div className="absolute right-6 top-20 w-60 p-4 rounded-xl bg-black border border-white/10 shadow-2xl z-50">

    <h3 className="text-sm mb-3 text-gray-300">Select Theme</h3>

    <div className="grid grid-cols-3 gap-3">

      {["blue","purple","green","red","orange","pink"].map(color => (
        <div
          key={color}
          onClick={()=>{
            setThemeColor(color);
            setShowTheme(false);
          }}
          className={`
            h-10 rounded-lg cursor-pointer hover:scale-105 transition
            ${color==="blue" && "bg-gradient-to-r from-blue-500 to-cyan-400"}
            ${color==="purple" && "bg-gradient-to-r from-purple-500 to-pink-500"}
            ${color==="green" && "bg-gradient-to-r from-green-500 to-emerald-400"}
            ${color==="red" && "bg-gradient-to-r from-red-500 to-orange-400"}
            ${color==="orange" && "bg-gradient-to-r from-orange-500 to-yellow-400"}
            ${color==="pink" && "bg-gradient-to-r from-pink-500 to-rose-400"}
          `}
        />
      ))}

    </div>

  </div>
)}

</div>

) : (

<button
onClick={()=>navigate("/login")}
className="px-4 py-2 rounded-xl bg-gradient-to-r ${getGradient()} hover:scale-105 transition"
>
Login
</button>

)}

</div>

</div>


{/* HERO */}

<section className="pt-40 pb-32 px-6 text-center">

<h1 className={`text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r ${getGradient()} bg-clip-text text-transparent`}>
PromptForge AI
</h1>

<p className="text-xl text-gray-300 mb-10">
Turn Ideas Into Full Software Projects Using AI
</p>

<div className="max-w-2xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-2xl">

<textarea
value={idea}
onChange={(e)=>setIdea(e.target.value)}
placeholder="Describe your project idea..."
className="w-full h-32 bg-transparent border border-white/10 rounded-xl p-4 mb-4 outline-none"
/>

<div className="flex justify-center gap-4">

<button
  onClick={generateProject}
  disabled={loading}
  className={`px-6 py-3 rounded-xl text-white font-semibold 
  bg-gradient-to-r ${getGradient()} 
  hover:scale-105 hover:shadow-xl 
  active:scale-95 transition-all duration-300`}
>
  {loading ? "Generating..." : "Generate Project" }
</button>

<button
  onClick={randomIdea}
  className={`px-6 py-3 rounded-xl text-white font-semibold 
  bg-gradient-to-r ${getGradient()} 
  hover:scale-105 hover:shadow-xl 
  active:scale-95 transition-all duration-300`}
>
 Random Idea
</button>

</div>

</div>

</section>


{/* FEATURES */}

<section id="features" className="py-24 px-6 max-w-6xl mx-auto">

<h2 className="text-4xl font-bold text-center mb-16">
Features
</h2>

<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

{[
["AI Project Generator","Generate full software architecture"],
["Tech Stack Suggestions","Get recommended frontend backend database"],
["Folder Structure Generator","Generate project folders"],
["Prompt Export","Copy prompts easily"]
].map((f,i)=>(

<div
key={i}
className="p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-purple-400 hover:shadow-purple-500/20 hover:shadow-2xl transition">

<h3 className="text-xl font-semibold mb-3">
{f[0]}
</h3>

<p className="text-gray-400">
{f[1]}
</p>

</div>

))}

</div>

</section>


{/* EXAMPLE */}

<section id="example" className="py-24 px-6 max-w-5xl mx-auto">

<h2 className="text-4xl font-bold text-center mb-16">
Example Output
</h2>

<div className="rounded-2xl p-8 backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl">

<h3 className="text-2xl font-semibold mb-6">
TaskFlow - Smart Task Manager
</h3>

<div className="mb-6">

<p className="text-gray-300 mb-2">Features:</p>

<ul className="text-gray-400 space-y-1">
<li>- Collaboration</li>
<li>- AI prioritization</li>
<li>- Analytics</li>
</ul>

</div>

<div className="mb-6">

<p className="text-gray-300 mb-3">Tech Stack</p>

<div className="flex gap-3">

{["Next.js","Tailwind","Supabase"].map(t=>(

<span key={t}
className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/10">
{t}
</span>

))}

</div>

</div>

<div>

<p className="text-gray-300 mb-3">Folder Structure</p>

<div className="bg-black/40 p-4 rounded-xl border border-white/10 font-mono text-sm text-gray-300">

{`taskflow/
 ├── app/
 ├── components/
 ├── lib/
 ├── api/
 └── database/`}

</div>

</div>

</div>

</section>

{/* ABOUT */}

<section id="about" className="py-24 px-6 max-w-6xl mx-auto space-y-24">

{/* About Intro */}

<div className="text-center max-w-3xl mx-auto">

<h2 className="text-4xl font-bold mb-6">
About PromptForge AI
</h2>

<p className="text-gray-400 text-lg leading-relaxed">
PromptForge AI is a modern AI-powered development assistant that helps developers,
founders, and creators turn simple ideas into complete software project architectures.
Instead of spending hours planning tech stacks, system design, and folder structures,
PromptForge AI generates a full development blueprint instantly.
</p>

</div>

{/* How It Works */}

<div>

<h3 className="text-3xl font-semibold text-center mb-12">
How It Works
</h3>

<div className="grid md:grid-cols-3 gap-8">

<div className="p-6 rounded-2xl bg-white/5 border border-white/10">
<h4 className="text-xl font-semibold mb-2">1. Enter Idea</h4>
<p className="text-gray-400">
Describe your startup or software idea in a few words.
</p>
</div>

<div className="p-6 rounded-2xl bg-white/5 border border-white/10">
<h4 className="text-xl font-semibold mb-2">2. AI Generates Architecture</h4>
<p className="text-gray-400">
AI generates features, tech stack, folder structure, and system design.
</p>
</div>

<div className="p-6 rounded-2xl bg-white/5 border border-white/10">
<h4 className="text-xl font-semibold mb-2">3. Build Faster</h4>
<p className="text-gray-400">
Use the generated blueprint to build your product faster.
</p>
</div>

</div>

</div>

{/* Tech Stack */}

<div>

<h3 className="text-3xl font-semibold text-center mb-12">
Technology Behind PromptForge
</h3>

<div className="flex flex-wrap justify-center gap-4">

{["React","TypeScript","Tailwind CSS","Supabase","Gemini AI","Framer Motion"].map((tech)=>(
<span key={tech}
className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300">
{tech}
</span>
))}

</div>

</div>

{/* Roadmap */}

<div>

<h3 className="text-3xl font-semibold text-center mb-12">
Product Roadmap
</h3>

<div className="grid md:grid-cols-3 gap-8">

<div className="p-6 rounded-2xl bg-white/5 border border-white/10">
<h4 className="font-semibold mb-2">Phase 1</h4>
<p className="text-gray-400">
AI project generation and prompt export.
</p>
</div>

<div className="p-6 rounded-2xl bg-white/5 border border-white/10">
<h4 className="font-semibold mb-2">Phase 2</h4>
<p className="text-gray-400">
User dashboard, saved projects, and history.
</p>
</div>

<div className="p-6 rounded-2xl bg-white/5 border border-white/10">
<h4 className="font-semibold mb-2">Phase 3</h4>
<p className="text-gray-400">
Full AI code generation and developer collaboration tools.
</p>
</div>

</div>

</div>

{/* Founder */}

<div className="text-center">

<h3 className="text-3xl font-semibold mb-6">
Creator
</h3>

<p className="text-gray-400">
Built by developers for developers to accelerate the software creation process using AI.
</p>

</div>

{/* GitHub */}

<div className="text-center">

<h3 className="text-3xl font-semibold mb-6">
Open Source
</h3>

<p className="text-gray-400 mb-6">
PromptForge AI is designed to help developers launch projects faster.
</p>

<a
href="https://github.com"
className="px-6 py-3 rounded-xl bg-gradient-to-r ${getGradient()} hover:scale-105 transition"
>
View on GitHub
</a>

</div>

</section>


{/* RESULT SCREEN */}

{showResult && (

<motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  className="fixed inset-0 z-50 overflow-auto pt-32 pb-20 px-6 text-white"
  style={{
    backgroundColor: "#000",
    backgroundImage: `
      radial-gradient(circle at 20% 20%, rgba(120,119,198,0.25), transparent),
      radial-gradient(circle at 80% 0%, rgba(255,0,150,0.2), transparent),
      radial-gradient(circle at 50% 100%, rgba(0,200,255,0.25), transparent)
    `
  }}
>

<div className="max-w-4xl mx-auto">

<h1 className="text-5xl mb-10 text-center font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
Generated Project
</h1>

<div className="bg-white/5 border border-white/10 p-8 rounded-2xl">

<div className="flex justify-between mb-6">

<h2 className="text-xl font-semibold">
AI Generated Output
</h2>

<button
  onClick={copyPrompt}
  className={`px-5 py-2.5 rounded-lg text-white font-semibold 
  bg-gradient-to-r ${getGradient()} 
  flex items-center gap-2
  hover:shadow-xl hover:-translate-y-0.5 
  active:scale-95 transition-all duration-300`}
>
 Copy Prompt
</button>

</div>

{loading ? (

<div className="text-center text-xl animate-pulse">
Generating AI Project...
</div>

):( 

<div className="prose prose-invert max-w-none text-gray-200">

<ReactMarkdown>
{`
 You are a top-tier full-stack software architect, product visionary, 
 and UI/UX expert with deep experience in building modern, scalable SaaS products.
 You think like a startup founder and design systems that are
 production-ready, user-centric, and visually exceptional.

${result}
`}
</ReactMarkdown>

</div>

)}

</div>

<div className="text-center mt-10">

<div className="flex justify-center">
<button
  onClick={() => setShowResult(false)}
  className="fixed top-5 left-5 z-50 
  px-4 py-2 rounded-lg text-sm font-medium text-white 
  bg-gradient-to-r from-purple-500 to-blue-500 
  hover:shadow-lg hover:-translate-y-0.5 
  active:scale-95 transition-all duration-300"
>
  ⬅ Back
</button>
</div>

</div>

</div>

</motion.div>

)}

</div>

);
}