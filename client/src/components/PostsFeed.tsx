'use client';

import { useQuery } from '@apollo/client';
import { GET_POSTS } from '@/graphql/queries/post.queries';
import PostCard from './PostCard';
import CreatePostForm from './CreatePostForm';

export default function PostsFeed() {
  const { data, loading, error, refetch } = useQuery(GET_POSTS, {
    variables: { limit: 20, skip: 0 },
  });

  if (loading) {
    return <div className="text-center py-8">Loading posts...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-500">
        Error loading posts: {error.message}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <CreatePostForm onPostCreated={() => refetch()} />
      <div className="space-y-4">
        {data?.posts?.map((post: any) => (
          <PostCard key={post._id} post={post} />
        ))}
        {data?.posts?.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No posts yet. Be the first to post!
          </div>
        )}
      </div>
    </div>
  );
}
