'use client';

import { useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { LIKE_POST } from '@/graphql/mutations/react.mutations';
import { GET_POSTS } from '@/graphql/queries/post.queries';
import { GET_ME } from '@/graphql/queries/user.queries';
import CommentsSection from './CommentsSection';

interface PostCardProps {
  post: {
    _id: string;
    content: string;
    images: string[];
    commentCount: number;
    createdAt: string;
    author: {
      _id: string;
      username: string;
      avatar?: string;
    };
    likes: Array<{
      _id: string;
      username: string;
      avatar?: string;
    }>;
  };
}

export default function PostCard({ post }: PostCardProps) {
  const [showComments, setShowComments] = useState(false);
  const { data: meData } = useQuery(GET_ME);
  const [likePost, { loading: likeLoading }] = useMutation(LIKE_POST, {
    update: (cache, { data }) => {
      if (data?.likePost) {
        try {
          const existingPosts = cache.readQuery<{ posts: any[] }>({
            query: GET_POSTS,
            variables: { limit: 20, skip: 0 },
          });

          if (existingPosts) {
            cache.writeQuery({
              query: GET_POSTS,
              variables: { limit: 20, skip: 0 },
              data: {
                posts: existingPosts.posts.map((p: any) =>
                  p._id === post._id ? data.likePost : p
                ),
              },
            });
          }
        } catch (error) {
          console.error('Error updating cache:', error);
        }
      }
    },
    refetchQueries: [{ query: GET_POSTS, variables: { limit: 20, skip: 0 } }],
  });

  const currentUserId = meData?.me?._id;
  const isLiked = post.likes.some((like) => like._id === currentUserId);
  const likeCount = post.likes.length;

  const handleLike = async () => {
    try {
      await likePost({
        variables: { postId: post._id },
      });
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
          {post.author.avatar ? (
            <img
              src={post.author.avatar}
              alt={post.author.username}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <span className="text-gray-600 font-semibold">
              {post.author.username[0].toUpperCase()}
            </span>
          )}
        </div>
        <div>
          <div className="font-semibold">{post.author.username}</div>
          <div className="text-sm text-gray-500">{formatDate(post.createdAt)}</div>
        </div>
      </div>

      <div className="mb-4 whitespace-pre-wrap">{post.content}</div>

      {post.images && post.images.length > 0 && (
        <div className="mb-4 grid grid-cols-2 gap-2">
          {post.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Post image ${index + 1}`}
              className="w-full h-48 object-cover rounded"
            />
          ))}
        </div>
      )}

      <div className="flex items-center gap-6 pt-4 border-t">
        <button
          onClick={handleLike}
          disabled={likeLoading}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
            isLiked
              ? 'bg-red-100 text-red-600 hover:bg-red-200'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <span className="text-lg">❤️</span>
          <span className="font-semibold">{likeCount}</span>          
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-2 px-4 py-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200"
        >
          <span className="text-lg">💬</span>
          <span className="font-semibold">{post.commentCount}</span>
        </button>
      </div>

      {showComments && (
        <div className="mt-4 pt-4 border-t">
          <CommentsSection postId={post._id} />
        </div>
      )}
    </div>
  );
}
