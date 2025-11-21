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
  },

  // --- Folder Operations ---

  async getAllFolders() {
    try {
      const { data, error } = await supabase
        .from('folders')
        .select('*')
        .order('name', { ascending: true });
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching folders:', error);
      throw error;
    }
  },

  async createFolder(folderData) {
    try {
      const { data, error } = await supabase
        .from('folders')
        .insert([folderData])
        .select()
        .single();
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating folder:', error);
      throw error;
    }
  },

  async updateFolder(id, folderData) {
    try {
      const { data, error } = await supabase
        .from('folders')
        .update(folderData)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating folder:', error);
      throw error;
    }
  },

  async deleteFolder(id, folderName) {
    try {
      // 1. Update all notes in this folder to 'General'
      const { error: updateError } = await supabase
        .from('notes')
        .update({ folder: 'General' })
        .eq('folder', folderName);
      if (updateError) throw updateError;

      // 2. Delete the folder itself
      const { error: deleteError } = await supabase
        .from('folders')
        .delete()
        .eq('id', id);
      if (deleteError) throw deleteError;

      return true;
    } catch (error) {
      console.error('Error deleting folder:', error);
      throw error;
    }
  }
};
