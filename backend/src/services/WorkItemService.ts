import { createClient } from '@supabase/supabase-js';
import { WorkItem } from '../models/WorkItem';

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
export const supabase = createClient(supabaseUrl, supabaseKey);

export class WorkItemService {
  static async getAll(): Promise<WorkItem[]> {
    const { data, error } = await supabase.from('work_items').select('*');
    if (error) throw error;
    return data as WorkItem[];
  }

  static async updateStatus(id: string, status: WorkItem['status']): Promise<void> {
    const { error } = await supabase.from('work_items').update({ status }).eq('id', id);
    if (error) throw error;
  }
}
