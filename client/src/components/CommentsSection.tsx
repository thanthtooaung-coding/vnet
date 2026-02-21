'use client';

import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_COMMENTS_BY_POST } from '@/graphql/queries/comment.queries';
import { CREATE_COMMENT } from '@/graphql/mutations/comment.mutations';
import { GET_POSTS } from '@/graphql/queries/post.queries';

interface CommentsSectionProps {
  postId: string;
}

export default function CommentsSection({ postId }: CommentsSectionProps) {
  const [commentContent, setCommentContent] = useState('');
  const { data, loading, refetch } = useQuery(GET_COMMENTS_BY_POST, {
    variables: { postId },
  });

  const [createComment, { loading: createLoading }] = useMutation(
    CREATE_COMMENT,
    {
      refetchQueries: [
        { query: GET_COMMENTS_BY_POST, variables: { postId } },
        { query: GET_POSTS },
      ],
      onCompleted: () => {
        setCommentContent('');
      },
    },
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentContent.trim()) return;

    try {
      await createComment({
        variables: {
          input: {
            postId,
            content: commentContent.trim(),
          },
        },
      });
    } catch (error) {
      console.error('Error creating comment:', error);
    }
  };

  if (loading) {
    return <div className="text-center py-4">Loading comments...</div>;
  }

  const comments = data?.commentsByPost || [];

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-2">
        <textarea
          value={commentContent}
          onChange={(e) => setCommentContent(e.target.value)}
          placeholder="Write a comment..."
          rows={2}
          maxLength={2000}
          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-sm"
        />
        <button
          type="submit"
          disabled={createLoading || !commentContent.trim()}
          className="px-4 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
        >
          {createLoading ? 'Posting...' : 'Comment'}
        </button>
      </form>

      <div className="space-y-3">
        {comments.length === 0 ? (
          <div className="text-center py-4 text-gray-500 text-sm">
            No comments yet. Be the first to comment!
          </div>
        ) : (
          comments.map((comment: any) => (
            <div key={comment._id} className="bg-gray-50 rounded-md p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                  {comment.author.avatar ? (
                    <img
                      src={comment.author.avatar}
                      alt={comment.author.username}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-gray-600 text-xs font-semibold">
                      {comment.author.username[0].toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="font-semibold text-sm">
                  {comment.author.username}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(comment.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm whitespace-pre-wrap">{comment.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
