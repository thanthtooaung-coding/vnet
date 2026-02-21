import { gql } from '@apollo/client';

export const LIKE_POST = gql`
  mutation LikePost($postId: ID!) {
    likePost(postId: $postId) {
      _id
      content
      images
      commentCount
      createdAt
      author {
        _id
        username
        email
        avatar
      }
      likes {
        _id
        username
        avatar
      }
    }
  }
`;
