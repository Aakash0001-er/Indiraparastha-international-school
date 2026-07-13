import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://uedmzrdkdhaqevppkxgp.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVlZG16cmRrZGhhcWV2cHBreGdwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM5NTg4MjgsImV4cCI6MjA5OTUzNDgyOH0.ivI2O0-Yw9JZbPPb8W8vqgSeLCKUYdprb1cSDfsFu8o';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
