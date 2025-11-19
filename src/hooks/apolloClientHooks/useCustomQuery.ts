import {
  DocumentNode,
  LazyQueryHookOptions,
  NoInfer,
  OperationVariables,
  QueryHookOptions,
  TypedDocumentNode,
  useLazyQuery,
  useQuery,
} from "@apollo/client";

export function useCustomQuery<
  OperationResult,
  Variables extends OperationVariables = {},
>(
  query: DocumentNode | TypedDocumentNode<OperationResult, Variables>,
  options:
    | QueryHookOptions<NoInfer<OperationResult>, Variables>
    | undefined = {},
  // * For Future purpose If we want only specific object from response
  // resolveResponse?: (<ResolvedResponse extends unknown, >(response: OperationResult) => ResolvedResponse)
) {
  const customOptions: typeof options = { fetchPolicy: "no-cache", ...options };
  const queryResult = useQuery(query, {
    ...customOptions,
  });
  // * For Future purpose If we want only specific object from response
  // const { data, ...rest } = queryResult;
  // if (data && resolveResponse) return { data: resolveResponse(data), ...rest };
  return queryResult;
}

export function useCustomLazyQuery<
  OperationResult,
  Variables extends OperationVariables = {},
>(
  query: DocumentNode | TypedDocumentNode<OperationResult, Variables>,
  options:
    | LazyQueryHookOptions<NoInfer<OperationResult>, Variables>
    | undefined = {},
) {
  const customOptions: typeof options = { fetchPolicy: "no-cache", ...options };
  const queryResult = useLazyQuery(query, {
    ...customOptions,
  });
  return queryResult;
}
