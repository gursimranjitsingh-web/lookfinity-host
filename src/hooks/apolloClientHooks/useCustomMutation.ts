import {
  ApolloCache,
  ApolloError,
  DefaultContext,
  DocumentNode,
  FetchResult,
  MutationFunctionOptions,
  MutationHookOptions,
  MutationResult,
  OperationVariables,
  TypedDocumentNode,
  useMutation,
} from '@apollo/client'
import { TAlertEnum, useAppDispatch } from 'stores'
import { pushMessageAlert } from 'stores/alert/services'
import { ERROR_RESPONSE_CODES } from 'utils/constants'
import { findKeyFromUnstructuredObject } from 'utils/functions/shared'

type CustomOptions = {
  onFormError?: (formFieldErrors: Record<string, string>) => void
}

type CustomMutationTuple<
  TData,
  TVariables,
  TContext = DefaultContext,
  TCache extends ApolloCache<any> = ApolloCache<any>,
> = [
  mutate: (
    options?: MutationFunctionOptions<TData, TVariables, TContext, TCache> &
      CustomOptions,
  ) => Promise<FetchResult<TData>>,
  result: MutationResult<TData>,
]

export default function useCustomMutation<
  OperationResult,
  Variables = OperationVariables,
>(
  mutation: DocumentNode | TypedDocumentNode<OperationResult, Variables>,
  options: MutationHookOptions<
    any,
    Variables,
    DefaultContext,
    ApolloCache<any>
  > = {},
): CustomMutationTuple<OperationResult, Variables> {
  const dispatch = useAppDispatch()

  const customOptions: typeof options = {
    fetchPolicy: 'no-cache',
    ...options,
  }

  const mutationResult = useMutation(mutation, {
    ...customOptions,
    onCompleted: (data) => {
      options.onCompleted?.(data)
    },
    onError: (err: ApolloError, ...args) => {
      options.onError?.(err, ...args)
    },
  })

  const originalMutationFunction = mutationResult[0]

  const mutationFunction = (
    optionsParam: MutationFunctionOptions<OperationResult, Variables> &
      CustomOptions = {},
  ) => {
    const newOptions:
      | MutationFunctionOptions<OperationResult, Variables>
      | undefined = {
      ...optionsParam,
      onCompleted: (data) => {
        optionsParam.onCompleted?.(data)
        const messageFromApiResponse = findKeyFromUnstructuredObject(
          data,
          'message',
        )
        if (messageFromApiResponse) {
          dispatch(
            pushMessageAlert({
              type: TAlertEnum.SUCCESS,
              message: messageFromApiResponse,
            }),
          )
        }
      },
      onError: (err: ApolloError, ...args) => {
        const errorsTillExtensions = err.graphQLErrors?.[0]?.extensions
        if (
          ERROR_RESPONSE_CODES.BadUserInput ===
          (errorsTillExtensions?.code as ERROR_RESPONSE_CODES)
        ) {
          optionsParam.onFormError?.(
            errorsTillExtensions?.argumentName as Record<string, string>,
          )
        }
        optionsParam.onError?.(err, ...args)
      },
    }
    return originalMutationFunction(newOptions)
  }
  const [, ...rest] = mutationResult

  return [mutationFunction, ...rest] as CustomMutationTuple<
    OperationResult,
    Variables
  >
}
