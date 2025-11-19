// * These are apollo client promise functions these are the alernative for useQuery, useMutation hooks
import {
  MutationOptions,
  OperationVariables,
  QueryOptions,
} from "@apollo/client";
import { TypedDocumentNode } from "@graphql-typed-document-node/core";
import client from "apollo";
import { DocumentNode } from "graphql";

type QueryOptionsType<QueryType> = Omit<
  QueryOptions<OperationVariables, QueryType>,
  "query" | "variables"
>;
type MutationOptionsType<QueryType> = Omit<
  MutationOptions<QueryType, OperationVariables>,
  "mutation" | "variables"
>;

const makeQuery = async <
  QueryType,
  Variables extends OperationVariables = OperationVariables,
>(
  query: DocumentNode | TypedDocumentNode<QueryType, Variables>,
  variables?: Variables,
  options: QueryOptionsType<QueryType> = {},
) => {
  const response = await client.query({
    query,
    variables,
    ...options,
  });

  return response;
};

const makeMutation = async <QueryType, Variables extends OperationVariables>(
  mutation: DocumentNode | TypedDocumentNode<QueryType, Variables>,
  variables: Variables,
  options: MutationOptionsType<QueryType> = {},
) => {
  const response = await client.mutate({
    mutation,
    variables,
    ...options,
  });

  return response;
};

export { makeMutation, makeQuery };
