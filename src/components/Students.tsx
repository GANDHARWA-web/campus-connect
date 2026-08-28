import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Students() {
  const [students, setStudents] = useState<any[]>([]);

  useEffect(() => {
    getStudents();
  }, []);

  async function getStudents() {
    const { data, error } = await supabase
      .from("students")
      .select("*");

    if (error) {
      console.error(error);
    } else {
      setStudents(data || []);
    }
  }

  return (
    <div>
      <h2>Students</h2>
      {students.map((s) => (
        <p key={s.id}>
          {s.name} - {s.branch}
        </p>
      ))}
    </div>
  );
}