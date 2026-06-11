import { redirect } from 'next/navigation';
import { getServerUser, getSupabaseServer } from '@/lib/supabase-server';
import { ProfileForm } from './ProfileForm';

export default async function ProfilePage() {
  const user = await getServerUser();
  if (!user) redirect('/account/login?redirect=/account/profile');

  const supabase = await getSupabaseServer();
  const { data: profile } = supabase
    ? await supabase.from('profiles').select('*').eq('id', user.id).single()
    : { data: null };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-bungee text-2xl sm:text-3xl text-[#1A2B5E] uppercase mb-8">
        My Profile
      </h1>
      <ProfileForm
        userId={user.id}
        email={user.email ?? ''}
        initialData={{
          fullName: profile?.full_name ?? '',
          phone: profile?.phone ?? '',
          addressLine1: profile?.address_line1 ?? '',
          city: profile?.city ?? '',
          postcode: profile?.postcode ?? '',
        }}
      />
    </div>
  );
}
