import { useState } from "react";
import { motion } from "framer-motion";

export default function LandingPage() {

const [idea,setIdea] = useState("");

const ideas = [
"Food Delivery App",
"AI Chatbot",
"Online Learning Platform",
"E-commerce Platform",
"Fitness Tracker"
];

const randomIdea = () => {

const random = ideas[Math.floor(Math.random()*ideas.length)];

setIdea(random);

};

return (

<div className="bg-black text-white min-h-screen">


{/* HERO */}

<section id="hero" className="pt-40 pb-32 px-6 text-center">

<h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
PromptForge AI
</h1>

<p className="text-xl text-gray-300 mb-10">
Turn Ideas Into Full Software Projects Using AI
</p>

<div className="max-w-2xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">

<textarea
value={idea}
onChange={(e)=>setIdea(e.target.value)}
placeholder="Describe your project idea..."
className="w-full h-32 bg-transparent border border-white/10 rounded-xl p-4 mb-4 outline-none"
/>

<div className="flex gap-4 justify-center">

<button className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600">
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

<motion.div
whileHover={{scale:1.05}}
className="bg-white/5 p-8 rounded-2xl border border-white/10"
>

<h3 className="text-xl mb-3">AI Prompt Generator</h3>

<p className="text-gray-400">
Generate full project prompts instantly with AI.
</p>

</motion.div>


<motion.div
whileHover={{scale:1.05}}
className="bg-white/5 p-8 rounded-2xl border border-white/10"
>

<h3 className="text-xl mb-3">Smart Idea Generator</h3>

<p className="text-gray-400">
Use random ideas to kickstart your project.
</p>

</motion.div>


<motion.div
whileHover={{scale:1.05}}
className="bg-white/5 p-8 rounded-2xl border border-white/10"
>

<h3 className="text-xl mb-3">Developer Ready Prompts</h3>

<p className="text-gray-400">
Perfect prompts for ChatGPT, Claude and other AI tools.
</p>

</motion.div>

</div>

</section>



{/* EXAMPLE */}

<section id="example" className="py-32 px-6 text-center">

<h2 className="text-4xl font-bold mb-10">
Example Prompt
</h2>

<div className="max-w-3xl mx-auto bg-white/5 border border-white/10 p-8 rounded-2xl text-left">

<pre className="whitespace-pre-wrap text-gray-300">

Act as a senior frontend architect.

Generate a modern SaaS frontend for a Food Delivery App.

Tech Stack:
React
TypeScript
Tailwind CSS
React Router
React Query

</pre>

</div>

</section>

</div>

);

}