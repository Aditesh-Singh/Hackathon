import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function History() {
  const [history, setHistory] = useState([]);
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) return;

      const { data } = await supabase
        .from("history")
        .select("*")
        .eq("user_id", userData.user.id)
        .order("created_at", { ascending: false });

      setHistory(data || []);
    };

    fetchHistory();
  }, []);

  return (
    <div
      className="min-h-screen text-white p-6 relative overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(circle at 20% 20%, rgba(120,119,198,0.25), transparent),
          radial-gradient(circle at 80% 0%, rgba(255,0,150,0.2), transparent),
          radial-gradient(circle at 50% 100%, rgba(0,200,255,0.25), transparent)
        `,
        backgroundColor: "#0f172a"
      }}
    >
        
  <button
  onClick={() => navigate("/")}
  className="fixed top-5 left-5 z-50 
  px-4 py-2 rounded-lg text-sm font-medium text-white 
  bg-gradient-to-r from-purple-500 to-blue-500 
  hover:shadow-lg hover:-translate-y-0.5 
  active:scale-95 transition-all duration-300"
>
  ⬅ Back
</button>

      <h1 className="text-3xl font-bold mb-8 text-center">
        📜 Your History
      </h1>

      <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">

        {/* LEFT SIDE */}
        <div className="space-y-4 max-h-[80vh] overflow-auto pr-2">

          {history.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelected(item)}
              className="p-4 rounded-xl cursor-pointer 
              bg-white/5 backdrop-blur-xl border border-white/10 
              hover:border-purple-400 hover:shadow-purple-500/20 hover:shadow-xl 
              transition-all duration-300 hover:-translate-y-1"
            >
              <h2 className="font-semibold truncate text-white">
                {item.idea}
              </h2>

              <p className="text-xs text-gray-400 mt-1">
                {new Date(item.created_at).toLocaleString()}
              </p>
            </div>
          ))}

        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 
        p-6 rounded-xl shadow-2xl max-h-[80vh] overflow-auto">

          {selected ? (
            <>
              <h2 className="text-xl font-bold mb-4">
                {selected.idea}
              </h2>

              <p className="text-sm text-gray-300 whitespace-pre-wrap">
                {selected.result}
              </p>
            </>
          ) : (
            <p className="text-gray-400 text-center">
              Select any history item 👈
            </p>
          )}
          <div className="flex items-center justify-between mb-6">


  <h1 className="text-2xl font-bold text-center flex-1">
    📜 Your History
  </h1>

</div>

        </div>

      </div>

    </div>
  );
}