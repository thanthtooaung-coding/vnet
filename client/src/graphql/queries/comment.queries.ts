import { gql } from '@apollo/client';

export const GET_COMMENTS_BY_POST = gql`
  query GetCommentsByPost($postId: ID!) {
    commentsByPost(postId: $postId) {
      _id
      content
      createdAt
      author {
        _id
        username
        avatar
      }
    }
  }
`;

export const GET_COMMENT_REPLIES = gql`
  query GetCommentReplies($parentCommentId: ID!) {
    commentReplies(parentCommentId: $parentCommentId) {
      _id
      content
      createdAt
      author {
        _id
        username
        avatar
      }
    }
  }
`;
