import { supabase } from "../supabase";

// CREATE dish
export async function addDish(potluckId, name, owner) {
  const { data, error } = await supabase
    .from("dishes")
    .insert([{ potluck_id: potluckId, name, owner }]);

  return { data, error };
}

// READ dishes for a potluck
export async function getDishes(potluckId) {
  const { data, error } = await supabase
    .from("dishes")
    .select("*")
    .eq("potluck_id", potluckId);

  return { data, error };
}

// DELETE dish
export async function deleteDish(id) {
  const { data, error } = await supabase
    .from("dishes")
    .delete()
    .eq("id", id);

  return { data, error };
}
