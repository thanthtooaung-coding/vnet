import { gql } from '@apollo/client';

export const GET_POSTS = gql`
  query GetPosts($limit: Int, $skip: Int) {
    posts(limit: $limit, skip: $skip) {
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

export const GET_POST = gql`
  query GetPost($id: ID!) {
    post(id: $id) {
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

export const GET_POSTS_BY_USER = gql`
  query GetPostsByUser($userId: ID!) {
    postsByUser(userId: $userId) {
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
