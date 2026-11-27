import { getSupabaseClient } from './supabase';

export function subscribeToDiscussionChanges(onChange: () => void): () => void {
  const supabase = getSupabaseClient();
  const channel = supabase
    .channel(`discussion-changes-${crypto.randomUUID()}`)
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: 'discussions',
    }, onChange)
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: 'discussion_replies',
    }, onChange)
    .subscribe((status, error) => {
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        console.error('Unable to subscribe to discussion updates:', error);
      }
    });

  return () => {
    void supabase.removeChannel(channel).then((status) => {
      if (status === 'error') {
        console.error('Unable to remove the discussion realtime channel.');
      }
    });
  };
}

export function subscribeToEnrollmentChanges(onChange: () => void): () => void {
  const supabase = getSupabaseClient();
  const channel = supabase
    .channel(`enrollment-changes-${crypto.randomUUID()}`)
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: 'enrollments',
    }, onChange)
    .subscribe((status, error) => {
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        console.error('Unable to subscribe to enrollment updates:', error);
      }
    });

  return () => {
    void supabase.removeChannel(channel).then((status) => {
      if (status === 'error') {
        console.error('Unable to remove the enrollment realtime channel.');
      }
    });
  };
}

export function subscribeToEnrollmentRequestChanges(onChange: () => void): () => void {
  const supabase = getSupabaseClient();
  const channel = supabase
    .channel(`enrollment-request-changes-${crypto.randomUUID()}`)
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: 'enrollment_requests',
    }, onChange)
    .subscribe((status, error) => {
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        console.error('Unable to subscribe to enrollment request updates:', error);
      }
    });

  return () => {
    void supabase.removeChannel(channel).then((status) => {
      if (status === 'error') {
        console.error('Unable to remove the enrollment request realtime channel.');
      }
    });
  };
}
