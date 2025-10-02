import { gql } from "@apollo/client";

export const GET_PORTFOLIOS = gql`
  query GetPortfolios {
    portfolios {
      slug
      title
      description
      image {
        url
      }
      demoUrl
      technologies {
        name
        category
        icon {
          url
        }
      }
      createdAt
    }
  }
`;
