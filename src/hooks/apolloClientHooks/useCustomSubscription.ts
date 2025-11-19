import {
  useSubscription,
  TypedDocumentNode,
  SubscriptionHookOptions,
  DocumentNode,
  OperationVariables,
  SubscriptionResult,
  NoInfer,
} from "@apollo/client";

export default function useCustomSubscription<
  TData,
  TVariables extends OperationVariables = OperationVariables,
>(
  subscription: DocumentNode | TypedDocumentNode<TData, TVariables>,
  options?: SubscriptionHookOptions<NoInfer<TData>, NoInfer<TVariables>>,
): SubscriptionResult<TData, TVariables> {
  const customOptions: typeof options = {};
  const subscriptionResult = useSubscription(subscription, {
    ...customOptions,
  });
  return subscriptionResult;
}
