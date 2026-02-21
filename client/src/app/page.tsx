'use client';

import { useRouter } from 'next/navigation';
import { useQuery } from '@apollo/client';
import { GET_ME } from '@/graphql/queries/user.queries';
import PostsFeed from '@/components/PostsFeed';
import AuthForm from '@/components/AuthForm';
import { client } from '@/lib/apollo-client';

export default function Home() {
  const router = useRouter();
  const { data, loading, error } = useQuery(GET_ME);


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (error && !error.message.includes('Unauthorized')) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Error loading data</h1>
          <p className="text-gray-600">{error.message}</p>
        </div>
      </div>
    );
  }

  if (!data?.me) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold text-center mb-8">Welcome to VNet</h1>
          <AuthForm />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold">VNet</h1>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">{data.me.username}</span>
              <button
                onClick={async () => {
                  localStorage.removeItem('token');
                  await client.clearStore();
                  window.location.href = '/';
                }}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-4xl mx-auto px-4 py-8">
        <PostsFeed />
      </main>
    </div>
  );
}
