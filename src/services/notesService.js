import { supabase } from '../lib/supabase'

export const notesService = {
  // Get all notes
  async getAllNotes() {
    try {
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching notes:', error)
      throw error
    }
  },

  // Create a new note
  async createNote(noteData) {
    try {
      const { data, error } = await supabase
        .from('notes')
        .insert([{
          title: noteData.title || 'Untitled',
          content: noteData.content || '',
          folder: noteData.folder || 'General'
        }])
        .select()
        .single()
      
      if (error) throw error
      return data
    } catch (error) {
      console.error('Error creating note:', error)
      throw error
    }
  },

  // Update an existing note
  async updateNote(id, noteData) {
    try {
      const { data, error } = await supabase
        .from('notes')
        .update({
          title: noteData.title,
          content: noteData.content,
          folder: noteData.folder,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single()
      
      if (error) throw error
      return data
    } catch (error) {
      console.error('Error updating note:', error)
      throw error
    }
  },

  // Delete a note
  async deleteNote(id) {
    try {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      return true
    } catch (error) {
      console.error('Error deleting note:', error)
      throw error
    }
  },

  // Get notes by folder
  async getNotesByFolder(folder) {
    try {
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('folder', folder)
        .order('created_at', { ascending: false })
      
      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching notes by folder:', error)
      throw error
    }
  }
}
