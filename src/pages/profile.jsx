import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "",
    dob: "",
    gender: ""
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getProfile = async () => {
      const { data: userData } = await supabase.auth.getUser();

      if (!userData.user) return;

      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userData.user.id)
        .single();

      if (data) {
        setProfile({
          name: data.name || "",
          dob: data.dob || "",
          gender: data.gender || ""
        });
      }
    };

    getProfile();
  }, []);

 const handleSave = async () => {
  setLoading(true);

  const { data: userData } = await supabase.auth.getUser();
  const userId = userData.user.id;

  // 🔥 safer check (no crash)
  const { data: existing, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId);

  console.log("existing:", existing);
  console.log("error:", error);

  if (!existing || existing.length === 0) {
    // INSERT
    const { error: insertError } = await supabase
      .from("profiles")
      .insert({
        id: userId,
        ...profile
      });

    if (insertError) {
      console.error(insertError);
      alert("Insert failed ❌");
    }
  } else {
    // UPDATE
    const { error: updateError } = await supabase
      .from("profiles")
      .update(profile)
      .eq("id", userId);

    if (updateError) {
      console.error(updateError);
      alert("Update failed ❌");
    }
  }

  setLoading(false);
  alert("Profile saved ✅");
};
  return (
  <div
    className="min-h-screen text-gray-900 flex items-center justify-center px-4 relative overflow-hidden"
style={{
  backgroundImage: `
    radial-gradient(circle at 10% 20%, rgba(99,102,241,0.15), transparent),
    radial-gradient(circle at 90% 10%, rgba(236,72,153,0.15), transparent),
    radial-gradient(circle at 50% 90%, rgba(59,130,246,0.15), transparent)
  `,
  backgroundColor: "rgb(188, 214, 241)"
}}

  >

    {/* Card */}
    <div className="w-[260px] min-h-[400px] p-6 rounded-xl 
    bg-white/70 backdrop-blur-xl border border-gray-200 shadow-2xl 
    relative overflow-hidden">

      {/* Glow */}
      <div className="absolute -top-20 -left-20 w-40 h-40 bg-purple-500/30 blur-[80px] rounded-full"></div>
      <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-blue-500/30 blur-[80px] rounded-full"></div>

      {/* 👤 HEADER (FIXED ALIGNMENT) */}
      <div className="flex items-center gap-3 mb-6">

        {/* Avatar */}
        <div className="relative">

          <div className="absolute inset-0 rounded-full 
          bg-gradient-to-r from-purple-500 to-blue-500 
          blur-md opacity-70"></div>

          <div className="relative w-12 h-12 rounded-full 
          bg-gradient-to-r from-purple-500 to-blue-500 
          flex items-center justify-center text-lg font-bold text-white
          border border-white/20 shadow-lg
          hover:scale-110 transition-all duration-300">
            {profile.name ? profile.name[0].toUpperCase() : "U"}
          </div>

        </div>

        {/* Name */}
        <div>
          <h2 className="text-sm font-semibold">
            {profile.name || "Your Name"}
          </h2>
          <p className="text-xs text-gray-400">
            Profile Settings
          </p>
        </div>

      </div>

      {/* FORM */}
      <div className="space-y-4">

        <input
          type="text"
          placeholder="Name"
          value={profile.name}
          onChange={(e)=>setProfile({...profile,name:e.target.value})}
          className="w-full p-2.5 text-sm rounded-lg 
          bg-black/40 border border-white/10 outline-none 
          focus:border-purple-400"
        />

        <input
          type="date"
          value={profile.dob}
          onChange={(e)=>setProfile({...profile,dob:e.target.value})}
          className="w-full p-2.5 text-sm rounded-lg 
          bg-black/40 border border-white/10 outline-none 
          focus:border-purple-400"
        />

        <select
          value={profile.gender}
          onChange={(e)=>setProfile({...profile,gender:e.target.value})}
          className="w-full p-2.5 text-sm rounded-lg 
          bg-black/40 border border-white/10 outline-none 
          focus:border-purple-400"
        >
          <option value="">Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        {/* Save */}
        <button
          onClick={handleSave}
          className="w-full py-2.5 text-sm rounded-lg font-medium 
          bg-gradient-to-r from-purple-500 to-blue-500 
          hover:shadow-lg hover:-translate-y-0.5 
          active:scale-95 transition-all duration-300"
        >
          {loading ? "Saving..." : "Save"}
        </button>

        {/* Back */}
        <button
          onClick={() => navigate("/")}
          className="w-full py-2.5 text-sm rounded-lg font-medium text-white 
          bg-gradient-to-r from-pink-500 to-orange-500 
          hover:shadow-lg hover:-translate-y-0.5 
          active:scale-95 transition-all duration-300"
        >
          
          
          Back
        </button>

      </div>

    </div>

  </div>
  );
}