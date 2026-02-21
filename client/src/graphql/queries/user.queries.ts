import { gql } from '@apollo/client';

export const GET_ME = gql`
  query GetMe {
    me {
      _id
      email
      username
      bio
      avatar
      coverImage
      followers
      following
      createdAt
    }
  }
`;

export const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      _id
      email
      username
      bio
      avatar
      coverImage
      followers
      following
      createdAt
    }
  }
`;

export const GET_USER_BY_USERNAME = gql`
  query GetUserByUsername($username: String!) {
    userByUsername(username: $username) {
      _id
      email
      username
      bio
      avatar
      coverImage
      followers
      following
      createdAt
    }
  }
`;

export const GET_USERS = gql`
  query GetUsers {
    users {
      _id
      username
      email
      avatar
      bio
    }
  }
`;
