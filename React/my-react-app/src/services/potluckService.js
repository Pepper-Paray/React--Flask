// src/services/potluckService.js
import { supabase } from '../supabase'

export async function createPotluck(title, date, userId) {
  return await supabase
    .from('potluck')
    .insert([{ title, date, created_by: userId }])
}

export async function getPotlucks() {
  return await supabase
    .from('potluck')
    .select('*')
}

export async function updatePotluck(id, updates) {
  return await supabase
    .from('potluck')
    .update(updates)
    .eq('id', id)
}

export async function deletePotluck(id) {
  return await supabase
    .from('potluck')
    .delete()
    .eq('id', id)
}
