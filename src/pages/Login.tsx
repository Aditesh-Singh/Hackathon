import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Login() {

const navigate = useNavigate();

const handleGoogleLogin = async () => {

  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
  });

  if(error){
    alert("Login Failed");
  }

};

return (

<div className="min-h-screen flex items-center justify-center bg-black text-white">

  <div className="p-10 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl text-center">

    <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
      Login to PromptForge
    </h1>

    <button
      onClick={handleGoogleLogin}
      className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition"
    >
      Continue with Google
    </button>

  </div>

</div>

);

}